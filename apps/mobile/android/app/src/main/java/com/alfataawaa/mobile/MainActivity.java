package com.alfataawaa.mobile;

import android.content.pm.ApplicationInfo;
import android.os.Bundle;
import android.util.Log;
import android.webkit.WebSettings;
import android.webkit.WebView;

import androidx.activity.EdgeToEdge;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        boolean isDebuggable =
            (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;

        WebView webView = getBridge().getWebView();
        WebSettings webSettings = webView.getSettings();

        if (isDebuggable) {
            webSettings.setMixedContentMode(
                WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
            );
        }

        Log.i(
            "AlFataawaaWebView",
            "Debuggable: " + isDebuggable
                + ", Mixed content mode: " + webSettings.getMixedContentMode()
        );
    }
}
