const $ = new Env('Locket_Full_Unlocked');

function handleRevenueCat() {
    let body = $response.body;
    if (!body) return $done({});
    try {
        let obj = JSON.parse(body);
        if (obj.subscriber) {
            // Mở khóa gói Gold Lifetime và các gói phổ biến
            obj.subscriber.entitlements = {
                "Gold": { "expires_date": "2099-12-31T23:59:59Z", "product_identifier": "locket_gold_lifetime", "purchase_date": "2024-01-01T00:00:00Z" },
                "premium": { "expires_date": "2099-12-31T23:59:59Z", "product_identifier": "locket_premium", "purchase_date": "2024-01-01T00:00:00Z" },
                "gold": { "expires_date": "2099-12-31T23:59:59Z", "product_identifier": "locket_gold_lifetime", "purchase_date": "2024-01-01T00:00:00Z" }
            };
            obj.subscriber.subscriptions = {
                "locket_gold_lifetime": { "billing_issues_detected_at": null, "expires_date": "2099-12-31T23:59:59Z", "is_sandbox": false, "original_purchase_date": "2024-01-01T00:00:00Z", "period_type": "normal", "purchase_date": "2024-01-01T00:00:00Z", "store": "app_store", "unsubscribe_detected_at": null }
            };
            obj.subscriber.management_url = "https://apps.apple.com/account/subscriptions";
        }
        if (obj.frames) { obj.frames = obj.frames.map(f => ({ ...f, is_premium: false })); }
        $done({ body: JSON.stringify(obj) });
    } catch (e) { $done({}); }
}

function handleFirebaseConfig() {
    let body = $response.body;
    if (!body) return $done({});
    try {
        let obj = JSON.parse(body);
        // Danh sách các key cần bật để mở khóa tính năng
        const premiumKeys = [
            'is_gold', 'is_premium', 'enable_filters', 'enable_gold_filters',
            'enable_premium_filters', 'show_gold_frames', 'show_premium_frames',
            'gold_subscription', 'gold_lifetime', 'premium_subscription',
            'enable_locket_gold', 'enable_locket_premium', 'is_locket_gold',
            'max_upload_video_duration', 'max_video_duration', 'max_video_upload_duration',
            'video_length', 'max_video_length', 'video_duration_limit'
        ];
        if (obj.entries) {
            obj.entries = obj.entries.map(entry => {
                if (premiumKeys.includes(entry.key)) { entry.value = "true"; }
                return entry;
            });
        }
        if (obj.config) {
            // Cấu hình các giá trị mở khóa
            obj.config.enable_gold = true; obj.config.enable_premium = true;
            obj.config.enable_filters = true; obj.config.show_gold_frames = true;
            obj.config.show_premium_frames = true; obj.config.max_video_duration = 45; // Video 45 giây
            obj.config.video_length = 45;
        }
        $done({ body: JSON.stringify(obj) });
    } catch (e) { $done({}); }
}

if ($request.url.includes("api.revenuecat.com")) { handleRevenueCat(); }
else if ($request.url.includes("firebaseremoteconfig.googleapis.com")) { handleFirebaseConfig(); }
else { $done({}); }

function Env(name) { return { name: name, log: (msg) => console.log(`[${name}] ${msg}`), done: (obj) => $done(obj) }; }
