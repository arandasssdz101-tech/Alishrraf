package com.school.admin;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(EmailComposerPlugin.class);

        // ملحق الدفع (اختياري) — موجود في نسخة المتجر فقط.
        try {
            Class<?> billing = Class.forName("com.mohamedamer.alishrafaltarbawi.PlayBillingPlugin");
            if (Plugin.class.isAssignableFrom(billing)) {
                //noinspection unchecked
                registerPlugin((Class<? extends Plugin>) billing);
            }
        } catch (ClassNotFoundException ignored) {
            // النسخة المباشرة لا تحتوي على ملحق الدفع.
        }

        super.onCreate(savedInstanceState);
    }
}
