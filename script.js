// مصفوفة ضخمة تضم أهم برامج وتطبيقات الموبايل المتاحة للويب
const apps = [
    // --- وسائل التواصل الاجتماعي والمراسلة ---
    { name: 'واتساب', icon: 'fa-brands fa-whatsapp', url: 'https://web.whatsapp.com', className: 'whatsapp' },
    { name: 'فيسبوك', icon: 'fa-brands fa-facebook', url: 'https://www.facebook.com', className: 'facebook' },
    { name: 'انستغرام', icon: 'fa-brands fa-instagram', url: 'https://www.instagram.com', className: 'instagram' },
    { name: 'تليجرام', icon: 'fa-brands fa-telegram', url: 'https://web.telegram.org', className: 'telegram' },
    { name: 'إكس (تويتر)', icon: 'fa-brands fa-x-twitter', url: 'https://www.x.com', className: 'x-twitter' },
    { name: 'سناب شات', icon: 'fa-brands fa-snapchat', url: 'https://web.snapchat.com', className: 'snapchat' },
    { name: 'ماسينجر', icon: 'fa-brands fa-facebook-messenger', url: 'https://www.messenger.com', className: 'facebook' },
    { name: 'تيك توك', icon: 'fa-brands fa-tiktok', url: 'https://www.tiktok.com', className: 'tiktok' },
    { name: 'بينتريست', icon: 'fa-brands fa-pinterest', url: 'https://www.pinterest.com', className: 'pinterest' },
    { name: 'ريديت', icon: 'fa-brands fa-reddit', url: 'https://www.reddit.com', className: 'reddit' },
    { name: 'ديسكورد', icon: 'fa-brands fa-discord', url: 'https://discord.com/app', className: 'discord' },
    { name: 'لينكد إن', icon: 'fa-brands fa-linkedin', url: 'https://www.linkedin.com', className: 'linkedin' },
    { name: 'ثريدز', icon: 'fa-solid fa-at', url: 'https://www.threads.net', className: 'instagram' },
    { name: 'تمبلر', icon: 'fa-brands fa-tumblr', url: 'https://www.tumblr.com', className: 'tumblr' },
    { name: 'سلاك', icon: 'fa-brands fa-slack', url: 'https://slack.com', className: 'slack' },
    { name: 'سكايب', icon: 'fa-brands fa-skype', url: 'https://web.skype.com', className: 'skype' },

    // --- الفيديو والتسلية والموسيقى ---
    { name: 'يوتيوب', icon: 'fa-brands fa-youtube', url: 'https://www.youtube.com', className: 'youtube' },
    { name: 'نتفليكس', icon: 'fa-solid fa-film', url: 'https://www.netflix.com', className: 'netflix' },
    { name: 'شاهد', icon: 'fa-solid fa-play', url: 'https://shahid.mbc.net', className: 'shahid' },
    { name: 'سبوتيفاي', icon: 'fa-brands fa-spotify', url: 'https://open.spotify.com', className: 'spotify' },
    { name: 'ساوند كلاود', icon: 'fa-brands fa-soundcloud', url: 'https://soundcloud.com', className: 'soundcloud' },
    { name: 'أنغامي', icon: 'fa-solid fa-music', url: 'https://play.anghami.com', className: 'anghami' },
    { name: 'تويتش', icon: 'fa-brands fa-twitch', url: 'https://www.twitch.tv', className: 'twitch' },
    { name: 'أمازون برايم', icon: 'fa-solid fa-video', url: 'https://www.primevideo.com', className: 'amazon' },
    { name: 'ديزني بلس', icon: 'fa-solid fa-tv', url: 'https://www.disneyplus.com', className: 'disney' },
    { name: 'OSN+', icon: 'fa-solid fa-compact-disc', url: 'https://www.osnplus.com', className: 'osn' },

    // --- التسوق والشراء عبر الإنترنت ---
    { name: 'أمازون', icon: 'fa-brands fa-amazon', url: 'https://www.amazon.com', className: 'amazon' },
    { name: 'جوميا', icon: 'fa-solid fa-bag-shopping', url: 'https://www.jumia.com', className: 'jumia' },
    { name: 'نون', icon: 'fa-solid fa-cart-shopping', url: 'https://www.noon.com', className: 'noon' },
    { name: 'علي إكسبريس', icon: 'fa-solid fa-store', url: 'https://www.aliexpress.com', className: 'aliexpress' },
    { name: 'إي باي (eBay)', icon: 'fa-brands fa-ebay', url: 'https://www.ebay.com', className: 'ebay' },
    { name: 'شي إن (Shein)', icon: 'fa-solid fa-shirt', url: 'https://www.shein.com', className: 'shein' },
    { name: 'سوق أوليكس / دوبيزل', icon: 'fa-solid fa-tags', url: 'https://www.dubizzle.com', className: 'olx' },

    // --- محركات البحث والأدوات والذكاء الاصطناعي ---
    { name: 'جوجل', icon: 'fa-brands fa-google', url: 'https://www.google.com', className: 'google' },
    { name: 'ChatGPT', icon: 'fa-solid fa-robot', url: 'https://chatgpt.com', className: 'chatgpt' },
    { name: 'خرائط جوجل', icon: 'fa-solid fa-location-dot', url: 'https://maps.google.com', className: 'google' },
    { name: 'جي ميل', icon: 'fa-solid fa-envelope', url: 'https://mail.google.com', className: 'gmail' },
    { name: 'ترجمة جوجل', icon: 'fa-solid fa-language', url: 'https://translate.google.com', className: 'google' },
    { name: 'جوجل درايف', icon: 'fa-brands fa-google-drive', url: 'https://drive.google.com', className: 'drive' },
    { name: 'كانفا', icon: 'fa-solid fa-palette', url: 'https://www.canva.com', className: 'canva' },
    { name: 'مايكروسوفت أوفيس', icon: 'fa-brands fa-microsoft', url: 'https://www.office.com', className: 'microsoft' },
    { name: 'أوبر', icon: 'fa-solid fa-car', url: 'https://m.uber.com', className: 'uber' },
    { name: 'كريم', icon: 'fa-solid fa-taxi', url: 'https://www.careem.com', className: 'careem' },
    { name: 'ويكيبيديا', icon: 'fa-brands fa-wikipedia-w', url: 'https://ar.wikipedia.org', className: 'wikipedia' },
    { name: 'بنك المعرفة', icon: 'fa-solid fa-book-bookmark', url: 'https://www.ekb.eg', className: 'ekb' },

    // --- الألعاب ومجتمعات الجيمرز ---
    { name: 'ستيم (Steam)', icon: 'fa-brands fa-steam', url: 'https://store.steampowered.com', className: 'steam' },
    { name: 'إبيك جيمز', icon: 'fa-solid fa-gamepad', url: 'https://store.epicgames.com', className: 'epic' },
    { name: 'روبلوكس', icon: 'fa-solid fa-cube', url: 'https://www.roblox.com', className: 'roblox' },
    { name: 'بث جوج ميني', icon: 'fa-solid fa-headset', url: 'https://poki.com', className: 'poki' }
];

const grid = document.getElementById('appsGrid');
const searchInput = document.getElementById('searchInput');

// دالة عرض البرامج
function displayApps(appList) {
    grid.innerHTML = '';
    
    if (appList.length === 0) {
        grid.innerHTML = `<div class="no-result">عذراً، لم نجد برنامجاً بهذا الاسم.</div>`;
        return;
    }

    appList.forEach(app => {
        const card = document.createElement('a');
        card.href = app.url;
        card.target = '_blank';
        
        card.className = `card ${app.className || ''}`;
        
        card.innerHTML = `
            <i class="${app.icon}"></i>
            <span>${app.name}</span>
        `;
        grid.appendChild(card);
    });
}

// محرك البحث الفوري
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    const filteredApps = apps.filter(app => app.name.toLowerCase().includes(query));
    displayApps(filteredApps);
});

// العرض الأولي لكل البرامج
document.addEventListener('DOMContentLoaded', () => {
    displayApps(apps);
});