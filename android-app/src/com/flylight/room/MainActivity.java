package com.flylight.room;

import android.app.Activity;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Window;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private static final String ALLOWED_HOST = "192.168.1.223";
    private static final String APP_URL = "http://" + ALLOWED_HOST + "/app.htm";

    private static final String OFFLINE_HTML =
        "<!DOCTYPE html><html lang='ru'><head><meta charset='utf-8'>" +
        "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
        "<style>" +
        "body{margin:0;background:#101318;color:#EEF1F5;font-family:sans-serif;" +
        "display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;box-sizing:border-box;text-align:center}" +
        ".card{max-width:340px;background:#191D24;border:1px solid rgba(255,255,255,.08);border-radius:24px;padding:28px 22px}" +
        "h1{margin:0 0 10px;font-size:22px}p{margin:0 0 22px;font-size:15px;color:#8A93A3;line-height:1.45}" +
        "button{width:100%;height:48px;border:none;border-radius:16px;background:#FFC98A;color:#101318;" +
        "font-size:16px;font-weight:700;cursor:pointer}" +
        "</style></head><body><div class='card'>" +
        "<h1>Нет связи с лентой</h1>" +
        "<p>Проверьте, что телефон подключён к домашнему Wi-Fi.</p>" +
        "<button onclick=\"location.replace('" + APP_URL + "')\">Повторить</button>" +
        "</div></body></html>";

    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Window w = getWindow();
        w.setStatusBarColor(Color.parseColor("#101318"));
        w.setNavigationBarColor(Color.parseColor("#101318"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#101318"));
        setContentView(webView);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri uri = req != null ? req.getUrl() : null;
                if (uri != null && ALLOWED_HOST.equals(uri.getHost())) {
                    return false;
                }
                return true;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
                if (req != null && req.isForMainFrame()) {
                    showOffline(view);
                }
            }

            @Override
            @SuppressWarnings("deprecation")
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                if (APP_URL.equals(failingUrl)) {
                    showOffline(view);
                }
            }
        });

        webView.loadUrl(APP_URL);
    }

    private void showOffline(WebView view) {
        view.loadDataWithBaseURL(null, OFFLINE_HTML, "text/html", "UTF-8", null);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
