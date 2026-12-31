package id.edssekolah.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends AppCompatActivity {

    private static final String APP_URL = "https://mardianto12mahato-mht.github.io/eds-sekolah-terpadu/";
    private static final String APP_HOST = "mardianto12mahato-mht.github.io";

    private WebView webView;
    private ValueCallback<Uri[]> fileUploadCallback;
    private ActivityResultLauncher<Intent> fileChooserLauncher;
    private final ExecutorService ioExecutor = Executors.newSingleThreadExecutor();
    private long lastBackPressMs = 0L;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF1B4B9C);
        webView = new WebView(this);
        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        setContentView(root);

        ViewCompat.setOnApplyWindowInsetsListener(root, (view, windowInsets) -> {
            Insets bars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return windowInsets;
        });

        fileChooserLauncher = registerForActivityResult(
                new ActivityResultContracts.StartActivityForResult(),
                result -> {
                    if (fileUploadCallback == null) return;
                    Uri[] uris = null;
                    if (result.getResultCode() == Activity.RESULT_OK && result.getData() != null) {
                        Intent data = result.getData();
                        if (data.getClipData() != null && data.getClipData().getItemCount() > 0) {
                            ClipData clip = data.getClipData();
                            List<Uri> list = new ArrayList<>();
                            for (int i = 0; i < clip.getItemCount(); i++) {
                                Uri u = clip.getItemAt(i).getUri();
                                if (u != null) list.add(u);
                            }
                            uris = list.toArray(new Uri[0]);
                        } else if (data.getData() != null) {
                            uris = new Uri[]{ data.getData() };
                        }
                    }
                    fileUploadCallback.onReceiveValue(uris);
                    fileUploadCallback = null;
                }
        );

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowContentAccess(true);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        ws.setUseWideViewPort(true);
        ws.setLoadWithOverviewMode(true);
        ws.setBuiltInZoomControls(true);
        ws.setDisplayZoomControls(false);
        ws.setSupportMultipleWindows(false);

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(@NonNull WebView view, @NonNull WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                String scheme = uri.getScheme();
                if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)) {
                    if (APP_HOST.equalsIgnoreCase(uri.getHost())) {
                        return false;
                    }
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (Exception ignored) { }
                    return true;
                }
                return false;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    String offlineHtml =
                            "<!doctype html><html lang='id'><head><meta charset='utf-8'>" +
                            "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
                            "<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:sans-serif;background:#F3F6FA;color:#0F172A;padding:20px;}" +
                            ".card{max-width:360px;background:#fff;border:1px solid #D5DFEC;border-radius:16px;padding:24px;text-align:center;}" +
                            "h1{margin:0 0 8px;font-size:19px;color:#1B4B9C;}p{margin:0 0 18px;font-size:14px;color:#475569;line-height:1.5;}" +
                            "a{display:inline-block;background:#1B4B9C;color:#fff;text-decoration:none;font-weight:700;padding:11px 22px;border-radius:10px;}</style></head>" +
                            "<body><div class='card'><h1>Koneksi Terputus</h1>" +
                            "<p>Pastikan HP terhubung ke internet untuk membuka data EDS Sekolah Terpadu.</p>" +
                            "<a href='" + APP_URL + "'>Coba Muat Ulang</a></div></body></html>";
                    view.loadDataWithBaseURL(null, offlineHtml, "text/html", "UTF-8", null);
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(
                    WebView view,
                    ValueCallback<Uri[]> filePathCallback,
                    FileChooserParams fileChooserParams
            ) {
                if (fileUploadCallback != null) {
                    fileUploadCallback.onReceiveValue(null);
                    fileUploadCallback = null;
                }
                fileUploadCallback = filePathCallback;

                Intent contentIntent = new Intent(Intent.ACTION_GET_CONTENT);
                contentIntent.addCategory(Intent.CATEGORY_OPENABLE);
                contentIntent.setType("*/*");

                if (fileChooserParams != null && fileChooserParams.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                    contentIntent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                }

                try {
                    fileChooserLauncher.launch(Intent.createChooser(contentIntent, "Pilih Berkas Bukti EDS"));
                    return true;
                } catch (Exception e) {
                    fileUploadCallback = null;
                    Toast.makeText(MainActivity.this, "Gagal membuka pemilih berkas.", Toast.LENGTH_SHORT).show();
                    return false;
                }
            }
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView == null) {
                    finish();
                    return;
                }
                webView.evaluateJavascript(
                        "(function(){ return (window.handleAndroidBackPress && window.handleAndroidBackPress()) ? 'true' : 'false'; })()",
                        val -> {
                            if ("\"true\"".equals(val) || "true".equals(val)) return;
                            if (webView != null && webView.canGoBack()) {
                                webView.goBack();
                                return;
                            }
                            long now = System.currentTimeMillis();
                            if (now - lastBackPressMs < 2000L) {
                                finish();
                            } else {
                                lastBackPressMs = now;
                                Toast.makeText(MainActivity.this, "Tekan sekali lagi untuk keluar dari EDS Sekolah", Toast.LENGTH_SHORT).show();
                            }
                        }
                );
            }
        });

        webView.loadUrl(APP_URL);
    }

    @Override
    protected void onDestroy() {
        if (fileUploadCallback != null) {
            fileUploadCallback.onReceiveValue(null);
            fileUploadCallback = null;
        }
        ioExecutor.shutdownNow();
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    public class AndroidBridge {

        @JavascriptInterface
        public void printCurrentPage(final String jobName) {
            runOnUiThread(() -> {
                if (webView == null) return;
                try {
                    PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                    if (pm == null) {
                        Toast.makeText(MainActivity.this, "Layanan cetak Android tidak tersedia.", Toast.LENGTH_SHORT).show();
                        return;
                    }
                    String safeJob = (jobName != null && !jobName.trim().isEmpty())
                            ? jobName.trim()
                            : "Laporan_EDS_Sekolah";
                    PrintDocumentAdapter adapter = webView.createPrintDocumentAdapter(safeJob);
                    PrintAttributes attrs = new PrintAttributes.Builder()
                            .setMediaSize(PrintAttributes.MediaSize.ISO_A4.asPortrait())
                            .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                            .build();
                    pm.print(safeJob, adapter, attrs);
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "Gagal membuka dialog cetak: " + e.getMessage(), Toast.LENGTH_LONG).show();
                }
            });
        }

        @JavascriptInterface
        public void saveBase64File(final String base64Data, final String filename, final String mimeType) {
            if (base64Data == null || base64Data.isEmpty()) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Isi berkas kosong.", Toast.LENGTH_SHORT).show());
                return;
            }
            ioExecutor.execute(() -> {
                try {
                    byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                    String rawName = (filename != null && !filename.trim().isEmpty()) ? filename.trim() : "EDS_Export.csv";
                    String safeName = rawName.replaceAll("[^a-zA-Z0-9._-]", "_");
                    String mime = (mimeType != null && !mimeType.trim().isEmpty()) ? mimeType.trim() : "application/octet-stream";

                    String msg;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        ContentValues cv = new ContentValues();
                        cv.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                        cv.put(MediaStore.Downloads.MIME_TYPE, mime);
                        cv.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/EDS_Sekolah");
                        ContentResolver resolver = getContentResolver();
                        Uri dlUri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                        if (dlUri != null) {
                            try (OutputStream os = resolver.openOutputStream(dlUri)) {
                                if (os != null) os.write(bytes);
                            }
                        }
                        msg = "Tersimpan di Download/EDS_Sekolah/" + safeName;
                    } else {
                        File extDir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                        if (extDir != null && !extDir.exists()) extDir.mkdirs();
                        File out = new File(extDir != null ? extDir : getFilesDir(), safeName);
                        try (FileOutputStream fos = new FileOutputStream(out)) {
                            fos.write(bytes);
                        }
                        msg = "Tersimpan: " + out.getName();
                    }

                    File sharedDir = new File(getCacheDir(), "shared");
                    if (!sharedDir.exists()) sharedDir.mkdirs();
                    File sharedFile = new File(sharedDir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(sharedFile)) {
                        fos.write(bytes);
                    }
                    Uri shareUri = FileProvider.getUriForFile(
                            MainActivity.this,
                            getPackageName() + ".fileprovider",
                            sharedFile
                    );

                    final String toastText = msg;
                    runOnUiThread(() -> {
                        Toast.makeText(MainActivity.this, toastText, Toast.LENGTH_LONG).show();
                        try {
                            Intent share = new Intent(Intent.ACTION_SEND);
                            share.setType(mime);
                            share.putExtra(Intent.EXTRA_STREAM, shareUri);
                            share.putExtra(Intent.EXTRA_SUBJECT, safeName);
                            share.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                            startActivity(Intent.createChooser(share, "Buka / Bagikan " + safeName));
                        } catch (Exception ignored) { }
                    });
                } catch (Exception e) {
                    final String err = e.getMessage();
                    runOnUiThread(() -> Toast.makeText(MainActivity.this, "Gagal menyimpan berkas: " + err, Toast.LENGTH_LONG).show());
                }
            });
        }
    }
}
