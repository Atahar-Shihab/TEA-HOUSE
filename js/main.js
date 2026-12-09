/**
 * The Tea House - Luxury Frontend Engine (Top 1% Craftsmanship)
 * - 8 Artisanal Harvest Blends (including AI-generated master reserves)
 * - Cinematic Video Background & Atmosphere Mode Controller
 * - Dynamic Currency & Temperature Unit conversion
 * - Interactive 5-Axis Flavor Radar (Sensory Matrix)
 * - Bespoke Tea Sommelier Recommendation Engine ("Find Your Harvest")
 * - 5-Stage Seed-to-Cup Craftsmanship Journey
 * - Virtual Tea Brewing Simulator with water sound & animated waves
 * - Floating Zen Soundscape Mini-Player Dock with track switcher
 * - Interactive Tasting Box (Cart) Drawer with Leaf Confetti
 * - Responsive Testimonial Carousel with pagination
 * - Editorial Gazette Quick-Read Modal & Reading List Bookmarks
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. GLOBAL STATE & CONFIGURATION
    // ==========================================
    let currentCurrency = 'USD';
    let currentTempUnit = 'C';
    let currentAtmosphere = 'hybrid'; // 'hybrid' | 'video' | 'webgl'
    let currentTheme = document.documentElement.getAttribute('data-theme') === 'ivory' ? 'ivory' : 'obsidian';

    const CURRENCY_RATES = {
        USD: { symbol: '$', rate: 1.0, decimals: 2 },
        EUR: { symbol: '€', rate: 0.92, decimals: 2 },
        GBP: { symbol: '£', rate: 0.79, decimals: 2 },
        JPY: { symbol: '¥', rate: 152.0, decimals: 0 }
    };

    function formatPrice(usdVal) {
        const cur = CURRENCY_RATES[currentCurrency] || CURRENCY_RATES.USD;
        const converted = usdVal * cur.rate;
        if (cur.decimals === 0) {
            return `${cur.symbol}${Math.round(converted).toLocaleString()}`;
        }
        return `${cur.symbol}${converted.toFixed(cur.decimals)}`;
    }

    function formatTemp(celsius) {
        if (currentTempUnit === 'F') {
            const f = Math.round((celsius * 9 / 5) + 32);
            return `${f}°F`;
        }
        return `${celsius}°C`;
    }

    function updateAllPricesAndTemps() {
        document.querySelectorAll('.product-price').forEach(el => {
            const usd = parseFloat(el.getAttribute('data-usd') || 0);
            if (usd > 0) {
                el.textContent = formatPrice(usd);
            }
        });

        document.querySelectorAll('.display-temp').forEach(el => {
            const c = parseInt(el.getAttribute('data-c') || 0);
            if (c > 0) {
                el.textContent = formatTemp(c);
            }
        });

        updateCartUI();
    }

    // Currency Switcher Buttons
    const currencyBtns = document.querySelectorAll('.currency-btn');
    currencyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cur = btn.getAttribute('data-currency');
            if (cur && CURRENCY_RATES[cur]) {
                currentCurrency = cur;
                currencyBtns.forEach(b => {
                    if (b.getAttribute('data-currency') === cur) {
                        b.className = 'currency-btn text-white font-bold hover:text-orange-400 px-1 transition-colors';
                    } else {
                        b.className = 'currency-btn text-neutral-400 hover:text-orange-400 px-1 transition-colors';
                    }
                });
                updateAllPricesAndTemps();
                if (window.teaAudio) window.teaAudio.playChime(659.25);
                showToast('Currency Updated', `Prices now displayed in ${cur}.`, 'fa-coins');
            }
        });
    });

    // Temperature Unit Buttons
    const tempUnitBtns = document.querySelectorAll('.temp-unit-btn');
    tempUnitBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const unit = btn.getAttribute('data-unit');
            if (unit === 'C' || unit === 'F') {
                currentTempUnit = unit;
                tempUnitBtns.forEach(b => {
                    if (b.getAttribute('data-unit') === unit) {
                        b.className = 'temp-unit-btn font-bold text-orange-400 px-1 transition-colors';
                    } else {
                        b.className = 'temp-unit-btn text-neutral-400 hover:text-orange-400 px-1 transition-colors';
                    }
                });
                updateAllPricesAndTemps();
                if (window.teaAudio) window.teaAudio.playChime(587.33);
                showToast('Temperature Unit', `Brewing temperatures set to °${unit}.`, 'fa-temperature-half');
            }
        });
    });

    // ==========================================
    // 2. ATMOSPHERE MODE CONTROLLER (VIDEO / 3D WEBGL / HYBRID)
    // ==========================================
    const videoContainer = document.getElementById('ambient-video-container');
    const threeContainer = document.getElementById('three-canvas-container');
    const atmosphereBtns = document.querySelectorAll('.atmosphere-btn');

    function setAtmosphereMode(mode) {
        currentAtmosphere = mode;
        atmosphereBtns.forEach(btn => {
            if (btn.getAttribute('data-atmosphere') === mode) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        if (mode === 'video') {
            if (videoContainer) videoContainer.style.opacity = '0.62';
            if (threeContainer) threeContainer.style.opacity = '0.05';
            showToast('Atmosphere Mode', 'Cinematic 4K Mountain Mist Video Loop active.', 'fa-film');
        } else if (mode === 'webgl') {
            if (videoContainer) videoContainer.style.opacity = '0';
            if (threeContainer) threeContainer.style.opacity = '1';
            showToast('Atmosphere Mode', '3D WebGL Botanical Leaves & Volumetric Mist active.', 'fa-cube');
        } else { // hybrid
            if (videoContainer) videoContainer.style.opacity = '0.38';
            if (threeContainer) threeContainer.style.opacity = '1';
            showToast('Atmosphere Mode', 'Hybrid Sanctuary: Video Mist + 3D Botanical Leaves.', 'fa-wand-magic-sparkles');
        }

        if (window.teaAudio) window.teaAudio.playChime(784);
    }

    atmosphereBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-atmosphere');
            if (mode) setAtmosphereMode(mode);
        });
    });

    // ==========================================
    // 2B. THEME CONTROLLER (OBSIDIAN / KYOTO IVORY)
    // ==========================================
    const themeBtns = document.querySelectorAll('.theme-btn');
    const navbarThemeToggle = document.getElementById('navbar-theme-toggle');
    const navbarThemeIcon = document.getElementById('navbar-theme-icon');
    const metaThemeColor = document.getElementById('meta-theme-color');

    function setTheme(theme, silent = false) {
        const nextTheme = theme === 'ivory' ? 'ivory' : 'obsidian';
        currentTheme = nextTheme;
        document.documentElement.setAttribute('data-theme', nextTheme);

        try {
            localStorage.setItem('tea-house-theme', nextTheme);
        } catch (e) {}

        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', nextTheme === 'ivory' ? '#f6f1e7' : '#0b0f14');
        }

        themeBtns.forEach(btn => {
            if (btn.getAttribute('data-theme-val') === nextTheme) {
                btn.classList.add('active');
                btn.classList.remove('text-neutral-400');
            } else {
                btn.classList.remove('active');
                btn.classList.add('text-neutral-400');
            }
        });

        if (navbarThemeIcon) {
            navbarThemeIcon.className = nextTheme === 'ivory'
                ? 'fa-solid fa-moon text-orange-500'
                : 'fa-solid fa-sun text-amber-400';
        }

        if (window.teaVisuals && typeof window.teaVisuals.setTheme === 'function') {
            window.teaVisuals.setTheme(nextTheme);
        }

        if (typeof updateRadarDisplay === 'function') {
            updateRadarDisplay(currentRadarId, true);
        }

        if (!silent) {
            if (window.teaAudio) window.teaAudio.playChime(nextTheme === 'ivory' ? 880 : 587.33);
            showToast(
                'Theme Switched',
                nextTheme === 'ivory' ? 'Kyoto Washi Ivory daylight palette enabled.' : 'Obsidian Ember night sanctuary restored.',
                nextTheme === 'ivory' ? 'fa-sun' : 'fa-moon'
            );
        }
    }

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-theme-val');
            if (val && val !== currentTheme) setTheme(val, false);
        });
    });

    if (navbarThemeToggle) {
        navbarThemeToggle.addEventListener('click', () => {
            setTheme(currentTheme === 'ivory' ? 'obsidian' : 'ivory', false);
        });
    }

    // ==========================================
    // 3. COMPLETE 8-DRINK PRODUCT DATABASE
    // ==========================================
    const PRODUCTS = {
        'milk-tea': {
            id: 'milk-tea',
            name: 'Hokkaido Cream Velvet',
            category: 'Milk Tea',
            tag: 'Award Winner 2026',
            priceUSD: 18.50,
            image: './images/tea-1.png',
            desc: 'A luxurious pairing of high-mountain Assam black tea with rich Hokkaido fresh cream and subtle Madagascar bourbon vanilla notes.',
            origin: 'Mount Ali, Taiwan & Hokkaido, Japan',
            tempC: 90,
            steepTime: '4 min',
            caffeine: 'Medium-High',
            caffeinePercent: 75,
            aroma: 'Sweet Malt & Madagascar Vanilla',
            notes: ['Madagascar Vanilla', 'Caramelized Malt', 'Silky Hokkaido Cream', 'Wild Clover Honey'],
            radarScores: [85, 75, 94, 60, 40],
            radarColor: 'rgba(255, 140, 30, 0.35)',
            radarStroke: '#ff8c1e',
            foodPairing: 'Vanilla Bean Canele & Salted Caramel Truffles',
            liquidGradient: 'linear-gradient(to top, #d97706, #fed7aa)'
        },
        'black-tea': {
            id: 'black-tea',
            name: 'Imperial Golden Yunnan',
            category: 'Black Tea',
            tag: 'Single Estate Reserve',
            priceUSD: 24.00,
            image: './images/tea-2.png',
            desc: 'Hand-plucked tender golden tips from 300-year-old wild tea arbors. Delivers an intoxicating fragrance of smoked plum and raw mountain honey.',
            origin: 'Fengqing, Yunnan Province',
            tempC: 95,
            steepTime: '3.5 min',
            caffeine: 'High',
            caffeinePercent: 90,
            aroma: 'Wild Honey & Smoked Plum',
            notes: ['Smoked Plum', 'Dark Chocolate', 'Wild Mountain Honey', 'Orchid Finish'],
            radarScores: [88, 65, 82, 95, 48],
            radarColor: 'rgba(239, 68, 68, 0.35)',
            radarStroke: '#ef4444',
            foodPairing: 'Single-Origin 85% Dark Chocolate & Roasted Walnuts',
            liquidGradient: 'linear-gradient(to top, #78350f, #b45309)'
        },
        'green-tea': {
            id: 'green-tea',
            name: 'Ceremonial Uji Jade',
            category: 'Green Tea',
            tag: 'First Flush Spring',
            priceUSD: 28.00,
            image: './images/tea-3.png',
            desc: 'Shade-grown for 21 days beneath bamboo screens to maximize theanine and umami. Stone-milled slowly for an ethereal emerald liquor.',
            origin: 'Uji, Kyoto, Japan',
            tempC: 75,
            steepTime: '2 min',
            caffeine: 'Medium',
            caffeinePercent: 55,
            aroma: 'Sweet Grass & Toasted Umami',
            notes: ['Fresh Spring Grass', 'Toasted Chestnut', 'Marine Umami', 'Pistachio Cream'],
            radarScores: [95, 82, 70, 40, 35],
            radarColor: 'rgba(34, 197, 94, 0.35)',
            radarStroke: '#22c55e',
            foodPairing: 'Kyoto Matcha Warabi Mochi & Sea Salt Edamame',
            liquidGradient: 'linear-gradient(to top, #15803d, #84cc16)'
        },
        'lemon-tea': {
            id: 'lemon-tea',
            name: 'Sicilia Bergamot Sunburst',
            category: 'Lemon Tea',
            tag: 'Botanical Infusion',
            priceUSD: 16.50,
            image: './images/tea-4.png',
            desc: 'Sun-drenched Mediterranean lemons cold-pressed with premium Ceylon orange pekoe and aromatic bergamot blossoms for invigorating vibrancy.',
            origin: 'Dimbula, Sri Lanka & Sicily, Italy',
            tempC: 85,
            steepTime: '3 min',
            caffeine: 'Low',
            caffeinePercent: 35,
            aroma: 'Zesty Citrus & Crisp Bergamot',
            notes: ['Sicilian Lemon Peel', 'Bergamot Bloom', 'Crisp Amber Tea', 'Cinnamon Bark'],
            radarScores: [60, 92, 75, 45, 96],
            radarColor: 'rgba(234, 179, 8, 0.35)',
            radarStroke: '#eab308',
            foodPairing: 'Sicilian Ricotta Cannoli & Meyer Lemon Shortbread',
            liquidGradient: 'linear-gradient(to top, #ca8a04, #fef08a)'
        },
        'matcha-latte': {
            id: 'matcha-latte',
            name: 'Kyoto Ceremonial Matcha Cloud',
            category: 'Matcha',
            tag: 'AI Artisan Masterpiece',
            priceUSD: 26.00,
            image: './images/tea-5.png',
            desc: 'Whisked ceremonial Uji matcha topped with whipped silky oat foam and dusting of jade powder. Velvety, lush, and antioxidant dense.',
            origin: 'Uji & Wazuka Hills, Kyoto',
            tempC: 70,
            steepTime: '1.5 min',
            caffeine: 'High',
            caffeinePercent: 85,
            aroma: 'Bamboo Forest & Sweet Cream Froth',
            notes: ['Whipped Oat Foam', 'Stone-Ground Matcha', 'Green Tea Powder', 'Velvet Umami'],
            radarScores: [98, 80, 65, 30, 30],
            radarColor: 'rgba(74, 222, 128, 0.35)',
            radarStroke: '#4ade80',
            foodPairing: 'Hokkaido Adzuki Bean Dorayaki & Black Sesame Mochi',
            liquidGradient: 'linear-gradient(to top, #166534, #4ade80)'
        },
        'white-tea': {
            id: 'white-tea',
            name: 'Sakura Silver Blossom White Tea',
            category: 'White Tea',
            tag: 'AI Artisan Masterpiece',
            priceUSD: 32.00,
            image: './images/tea-6.png',
            desc: 'Unopened silver needle buds infused with hand-gathered Yoshino cherry blossom petals. Delivers an ethereal pale rose liquor with nectar finishes.',
            origin: 'Fuding Mountain & Yoshino, Nara',
            tempC: 80,
            steepTime: '5 min',
            caffeine: 'Low',
            caffeinePercent: 25,
            aroma: 'Cherry Blossom Petals & Spring Morning Dew',
            notes: ['Wild Sakura Blossom', 'White Peach', 'Silver Needle Down', 'Alpine Nectar'],
            radarScores: [60, 98, 88, 20, 55],
            radarColor: 'rgba(244, 114, 182, 0.35)',
            radarStroke: '#f472b6',
            foodPairing: 'Lychee Rose Macarons & Shiso Leaf Sorbet',
            liquidGradient: 'linear-gradient(to top, #be185d, #fbcfe8)'
        },
        'oolong-tea': {
            id: 'oolong-tea',
            name: 'Charcoal Roasted Alishan Oolong',
            category: 'Oolong Tea',
            tag: 'AI Artisan Masterpiece',
            priceUSD: 29.50,
            image: './images/tea-7.png',
            desc: 'High-altitude tightly rolled pearls cured over longan charcoal woks. Imparts complex layers of mountain orchid, warm caramel, and smoke.',
            origin: 'Alishan Mountain Canopy, 2,200m',
            tempC: 95,
            steepTime: '3 min',
            caffeine: 'Medium',
            caffeinePercent: 65,
            aroma: 'Roasted Orchid & Longan Wood Smoke',
            notes: ['Longan Charcoal', 'Wild Mountain Orchid', 'Toasted Pecan', 'Amber Molasses'],
            radarScores: [85, 78, 85, 96, 45],
            radarColor: 'rgba(217, 119, 6, 0.35)',
            radarStroke: '#d97706',
            foodPairing: 'Salted Duck Egg Yolk Mooncake & Smoked Almonds',
            liquidGradient: 'linear-gradient(to top, #92400e, #f59e0b)'
        },
        'chai-elixir': {
            id: 'chai-elixir',
            name: 'Royal Saffron Spiced Chai',
            category: 'Spiced Chai',
            tag: 'AI Artisan Masterpiece',
            priceUSD: 21.00,
            image: './images/tea-8.png',
            desc: 'Ancient Ayurvedic blend of malty Assam leaf with crushed cinnamon quills, green cardamom pods, star anise, and fragrant Kashmiri saffron.',
            origin: 'Brahmaputra Valley & Kashmir',
            tempC: 95,
            steepTime: '4.5 min',
            caffeine: 'Medium-High',
            caffeinePercent: 80,
            aroma: 'Cinnamon Bark, Star Anise & Kashmiri Saffron',
            notes: ['Kashmiri Saffron Threads', 'Ceylon Cinnamon', 'Cracked Cardamom', 'Golden Foam'],
            radarScores: [90, 75, 90, 88, 70],
            radarColor: 'rgba(245, 158, 11, 0.35)',
            radarStroke: '#f59e0b',
            foodPairing: 'Cardamom Pistachio Kulfi & Spiced Shortbread',
            liquidGradient: 'linear-gradient(to top, #b45309, #fde047)'
        }
    };

    // Journal Database for Quick-Read Drawer
    const ARTICLES = {
        'article-1': {
            title: 'The 7 Pillars of Traditional Gongfu Ceremony: Stillness in Every Pour',
            category: 'Rituals',
            date: 'Feb 14, 2026 • 5 min read',
            image: './images/news-1.png',
            tagColor: 'text-orange-400',
            content: `
                <p class="text-neutral-300 leading-relaxed mb-4 text-sm sm:text-base">
                    In the sacred rhythm of the Gongfu tea ceremony, the brewing vessel is not merely an instrument—it is an altar of mindful attention. Originating in the Chaozhou region of Guangdong during the Song Dynasty, Gongfu translates literally to "making tea with consummate skill and patience."
                </p>
                <blockquote class="p-4 my-4 rounded-xl border-l-4 border-orange-500 bg-white/5 text-orange-200 italic text-sm">
                    "Water heated to the precise sound of 'fish eyes' bubbling whispers the soul of the mountain directly to the leaves."
                </blockquote>
                <h4 class="font-bold text-white text-base mt-4 mb-2">The Seven Sacred Movements</h4>
                <p class="text-neutral-300 leading-relaxed mb-3 text-sm">
                    1. <strong>Warming the Vessel:</strong> Purifying clay with boiling glacier spring water.<br>
                    2. <strong>Appreciating the Dry Leaf:</strong> Inhaling volatile aromatics from the heated gaiwan.<br>
                    3. <strong>The Awakening Rinse:</strong> A flash 3-second infusion to unfurl delicate leaf veins.<br>
                    4. <strong>High Pour for Aeration:</strong> Pouring from height to awaken dissolved oxygen.<br>
                    5. <strong>Low Pour for Fragrance Retention:</strong> Serving close to the rim to lock in volatile esters.<br>
                    6. <strong>Fair Cup Distribution:</strong> Ensuring every guest receives identical liquor density.<br>
                    7. <strong>Empty Cup Contemplation:</strong> Reading the lingering honeyed resonance on cool porcelain.
                </p>
            `
        },
        'article-2': {
            title: 'Spring High-Mountain Expedition: Foraging Wild Camellia in Alishan',
            category: 'Harvest 2026',
            date: 'Mar 02, 2026 • 7 min read',
            image: './images/news-2.png',
            tagColor: 'text-emerald-400',
            content: `
                <p class="text-neutral-300 leading-relaxed mb-4 text-sm sm:text-base">
                    At 2,200 meters above the sea in the misty canopies of Taiwan’s central mountain range, dawn breaks through heavy sea-fog. Here, ancient wild Camellia sinensis varieties grow untamed amidst native bamboo forests and cedar groves.
                </p>
                <blockquote class="p-4 my-4 rounded-xl border-l-4 border-emerald-500 bg-white/5 text-emerald-200 italic text-sm">
                    "The diurnal swing of twenty degrees between noon sunlight and freezing twilight forces the tea bud to synthesize rich, protective amino acids."
                </blockquote>
                <h4 class="font-bold text-white text-base mt-4 mb-2">Why High Altitude Matters</h4>
                <p class="text-neutral-300 leading-relaxed mb-3 text-sm">
                    High mountain UV radiation triggers the biosynthesis of catechins and soothing theanine. When handpicked exclusively during the two-week spring flush window, the buds contain three times the essential volatile oils of lowland agricultural harvests.
                </p>
            `
        },
        'article-3': {
            title: 'The Neuroscience of L-Theanine: Why Green Tea Sharpens Cognitive Flow',
            category: 'Wellness',
            date: 'Mar 10, 2026 • 4 min read',
            image: './images/news-3.png',
            tagColor: 'text-amber-400',
            content: `
                <p class="text-neutral-300 leading-relaxed mb-4 text-sm sm:text-base">
                    Modern neuroimaging studies confirm what Zen Buddhist monks discovered centuries ago: ceremonial green tea uniquely promotes a state of "alert calmness"—sustained cognitive focus devoid of jitteriness or anxiety.
                </p>
                <blockquote class="p-4 my-4 rounded-xl border-l-4 border-amber-500 bg-white/5 text-amber-200 italic text-sm">
                    "L-Theanine crosses the blood-brain barrier to trigger synchronous Alpha brainwave activity (8–12 Hz), typical of deep meditative absorption."
                </blockquote>
                <h4 class="font-bold text-white text-base mt-4 mb-2">The Golden Ratio with Natural Caffeine</h4>
                <p class="text-neutral-300 leading-relaxed mb-3 text-sm">
                    Unlike synthetic energy drinks or coffee that cause abrupt spikes in cortisol and subsequent crashes, the 1:2 ratio of natural caffeine to L-Theanine in shaded gyokuro and matcha creates a steady, 4-to-6 hour cognitive flow state.
                </p>
            `
        }
    };

    // State
    const cart = [];

    // ==========================================
    // 4. CLEAN SPOTLIGHT TRACKING FOR CARDS
    // ==========================================
    const spotlightCards = document.querySelectorAll('.card-spotlight, .product-card, .bento-card, .journal-card');
    let lastAudioHoverTime = 0;

    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });

        card.addEventListener('mouseenter', () => {
            const now = Date.now();
            if (now - lastAudioHoverTime > 300 && window.teaAudio && window.teaAudio.isPlaying) {
                window.teaAudio.playChime(659.25);
                lastAudioHoverTime = now;
            }
        });
    });

    // ==========================================
    // 5. MOBILE NAVIGATION TOGGLE
    // ==========================================
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const mobileMenuDropdown = document.getElementById('mobile-menu-dropdown');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileMenuToggle && mobileMenuDropdown) {
        mobileMenuToggle.addEventListener('click', () => {
            const isHidden = mobileMenuDropdown.classList.contains('hidden');
            if (isHidden) {
                mobileMenuDropdown.classList.remove('hidden');
                if (mobileMenuIcon) {
                    mobileMenuIcon.classList.remove('fa-bars');
                    mobileMenuIcon.classList.add('fa-xmark');
                }
            } else {
                mobileMenuDropdown.classList.add('hidden');
                if (mobileMenuIcon) {
                    mobileMenuIcon.classList.remove('fa-xmark');
                    mobileMenuIcon.classList.add('fa-bars');
                }
            }
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuDropdown.classList.add('hidden');
                if (mobileMenuIcon) {
                    mobileMenuIcon.classList.remove('fa-xmark');
                    mobileMenuIcon.classList.add('fa-bars');
                }
            });
        });
    }

    // ==========================================
    // 6. SCROLL PROGRESS & BACK TO TOP RING
    // ==========================================
    const scrollProgress = document.getElementById('scroll-progress');
    const headerNav = document.getElementById('main-navbar');
    const backToTopBtn = document.getElementById('back-to-top');
    const progressCircle = document.getElementById('progress-circle');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }

        if (headerNav) {
            if (scrollTop > 40) {
                headerNav.classList.add('bg-black/80', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-2');
                headerNav.classList.remove('py-3', 'sm:py-4');
            } else {
                headerNav.classList.remove('bg-black/80', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-2');
                headerNav.classList.add('py-3', 'sm:py-4');
            }
        }

        if (backToTopBtn) {
            if (scrollTop > 350) {
                backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-6');
                backToTopBtn.classList.add('opacity-100', 'translate-y-0');
            } else {
                backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-6');
                backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
            }
        }

        if (progressCircle) {
            const circumference = 2 * Math.PI * 18;
            const offset = circumference - (progress / 100) * circumference;
            progressCircle.style.strokeDashoffset = offset;
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.teaAudio) window.teaAudio.playChime(659.25);
        });
    }

    // ==========================================
    // 7. TOAST NOTIFICATION ENGINE
    // ==========================================
    const toastContainer = document.getElementById('toast-container');
    function showToast(title, message, iconClass = 'fa-leaf') {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                <i class="fa-solid ${iconClass}"></i>
            </div>
            <div>
                <h4 class="font-bold text-sm text-white">${title}</h4>
                <p class="text-xs text-neutral-300">${message}</p>
            </div>
        `;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-out');
            setTimeout(() => toast.remove(), 300);
        }, 3400);
    }
    window.showToast = showToast;

    // ==========================================
    // 8. TEA CONFETTI BURST GENERATOR
    // ==========================================
    function spawnTeaConfetti(originX, originY) {
        const count = 18;
        const colors = ['#4ade80', '#22c55e', '#f59e0b', '#fb923c', '#e2e8f0', '#e6a623'];

        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'tea-confetti';
            confetti.style.left = `${originX}px`;
            confetti.style.top = `${originY}px`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 85;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            const rot = (Math.random() - 0.5) * 540;

            confetti.style.setProperty('--tx', `${tx}px`);
            confetti.style.setProperty('--ty', `${ty}px`);
            confetti.style.setProperty('--rot', `${rot}deg`);

            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 850);
        }
    }

    // ==========================================
    // 9. PRODUCT FILTER TABS
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const productCards = document.querySelectorAll('.product-item-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('bg-gradient-to-r', 'from-[#ff8938]', 'to-[#ff0000]', 'text-white', 'border-transparent');
                b.classList.add('bg-white/5', 'text-neutral-300', 'border-white/10');
            });

            btn.classList.add('bg-gradient-to-r', 'from-[#ff8938]', 'to-[#ff0000]', 'text-white', 'border-transparent');
            btn.classList.remove('bg-white/5', 'text-neutral-300', 'border-white/10');

            if (window.teaAudio) window.teaAudio.playChime(523.25);

            const filter = btn.getAttribute('data-filter');
            productCards.forEach((card, index) => {
                const cat = card.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 25 + 10);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 10. INTERACTIVE FLAVOR RADAR (SENSORY MATRIX)
    // ==========================================
    const radarSelectBtns = document.querySelectorAll('.radar-select-btn');
    const radarPolygon = document.getElementById('radar-live-polygon');
    const radarDots = [
        document.getElementById('radar-dot-0'),
        document.getElementById('radar-dot-1'),
        document.getElementById('radar-dot-2'),
        document.getElementById('radar-dot-3'),
        document.getElementById('radar-dot-4')
    ];
    const radarTitle = document.getElementById('radar-blend-title');
    const radarTag = document.getElementById('radar-blend-tag');
    const radarDesc = document.getElementById('radar-blend-desc');
    const radarPairingText = document.getElementById('radar-pairing-text');
    const radarAddBoxBtn = document.getElementById('radar-add-box-btn');
    const radarBrewLink = document.getElementById('radar-brew-link');

    let currentRadarId = 'green-tea';

    const RADAR_ANGLES = [
        -Math.PI / 2,
        -Math.PI / 2 + (2 * Math.PI / 5) * 1,
        -Math.PI / 2 + (2 * Math.PI / 5) * 2,
        -Math.PI / 2 + (2 * Math.PI / 5) * 3,
        -Math.PI / 2 + (2 * Math.PI / 5) * 4
    ];

    function calculateRadarPoints(scores) {
        const cx = 180;
        const cy = 180;
        const maxR = 120;
        const points = [];

        for (let i = 0; i < 5; i++) {
            const scoreFraction = Math.max(0.1, (scores[i] || 50) / 100);
            const r = maxR * scoreFraction;
            const angle = RADAR_ANGLES[i];
            const x = Math.round(cx + r * Math.cos(angle));
            const y = Math.round(cy + r * Math.sin(angle));
            points.push({ x, y });
        }
        return points;
    }

    function updateRadarDisplay(teaId, silent = false) {
        const prod = PRODUCTS[teaId];
        if (!prod || !radarPolygon) return;

        currentRadarId = teaId;
        const points = calculateRadarPoints(prod.radarScores);
        const pointsStr = points.map(p => `${p.x},${p.y}`).join(' ');

        radarPolygon.setAttribute('points', pointsStr);
        radarPolygon.setAttribute('fill', prod.radarColor);
        radarPolygon.setAttribute('stroke', prod.radarStroke);

        points.forEach((p, idx) => {
            if (radarDots[idx]) {
                radarDots[idx].setAttribute('cx', p.x);
                radarDots[idx].setAttribute('cy', p.y);
                radarDots[idx].setAttribute('fill', prod.radarStroke);
            }
        });

        if (radarTitle) radarTitle.textContent = prod.name;
        if (radarTag) {
            radarTag.textContent = prod.tag;
            radarTag.style.borderColor = prod.radarStroke;
            radarTag.style.color = prod.radarStroke;
        }
        if (radarDesc) radarDesc.textContent = prod.desc;
        if (radarPairingText) radarPairingText.textContent = prod.foodPairing;

        prod.radarScores.forEach((val, idx) => {
            const valEl = document.getElementById(`radar-val-${idx}`);
            const barEl = document.getElementById(`radar-bar-${idx}`);
            if (valEl) valEl.textContent = `${val} / 100`;
            if (barEl) {
                barEl.style.width = `${val}%`;
                barEl.style.background = prod.radarStroke;
            }
        });

        radarSelectBtns.forEach(btn => {
            if (btn.getAttribute('data-radar-id') === teaId) {
                btn.className = `radar-select-btn px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold transition-all border shadow-lg`;
                btn.style.backgroundColor = prod.radarColor;
                btn.style.borderColor = prod.radarStroke;
                btn.style.color = currentTheme === 'ivory' ? '#1e1915' : '#ffffff';
            } else {
                btn.className = 'radar-select-btn px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold transition-all bg-white/5 text-neutral-300 border border-white/10 hover:border-white/25';
                btn.style.backgroundColor = '';
                btn.style.borderColor = '';
                btn.style.color = '';
            }
        });

        if (!silent && window.teaAudio) window.teaAudio.playChime(659.25);
    }

    radarSelectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-radar-id');
            updateRadarDisplay(id);
        });
    });

    if (radarAddBoxBtn) {
        radarAddBoxBtn.addEventListener('click', (e) => {
            addToCart(currentRadarId, e);
        });
    }

    if (radarBrewLink) {
        radarBrewLink.addEventListener('click', () => {
            selectBrewBlend(currentRadarId);
        });
    }

    // ==========================================
    // 11. BESPOKE TEA SOMMELIER ("FIND YOUR HARVEST")
    // ==========================================
    const sommelierOptions = document.querySelectorAll('.sommelier-option');
    const sommelierTitle = document.getElementById('sommelier-title');
    const sommelierTag = document.getElementById('sommelier-tag');
    const sommelierDesc = document.getElementById('sommelier-desc');
    const sommelierPrice = document.getElementById('sommelier-price');
    const sommelierImage = document.getElementById('sommelier-image');
    const sommelierScore = document.getElementById('sommelier-score');
    const sommelierGlow = document.getElementById('sommelier-glow');
    const sommelierAddBtn = document.getElementById('sommelier-add-btn');

    let sommelierAnswers = {
        mood: 'clarity',
        flavor: 'vegetal',
        time: 'morning'
    };

    let recommendedBlendId = 'green-tea';

    function evaluateSommelierRecommendation() {
        const { mood, flavor, time } = sommelierAnswers;

        if (mood === 'comfort' || flavor === 'creamy') {
            recommendedBlendId = 'milk-tea';
        } else if (mood === 'serenity' && flavor === 'smoky') {
            recommendedBlendId = 'oolong-tea';
        } else if (mood === 'serenity' || flavor === 'smoky') {
            recommendedBlendId = 'black-tea';
        } else if (mood === 'vitality' && flavor === 'citrus') {
            recommendedBlendId = 'lemon-tea';
        } else if (mood === 'vitality' || flavor === 'spicy') {
            recommendedBlendId = 'chai-elixir';
        } else if (flavor === 'floral' || time === 'evening') {
            recommendedBlendId = 'white-tea';
        } else if (mood === 'clarity' && time === 'morning') {
            recommendedBlendId = 'matcha-latte';
        } else {
            recommendedBlendId = 'green-tea';
        }

        const prod = PRODUCTS[recommendedBlendId];
        if (!prod) return;

        if (sommelierImage) {
            sommelierImage.style.transform = 'scale(0.9) translateY(5px)';
            sommelierImage.style.opacity = '0.5';
            setTimeout(() => {
                sommelierImage.src = prod.image;
                sommelierImage.style.transition = 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
                sommelierImage.style.transform = 'scale(1) translateY(0)';
                sommelierImage.style.opacity = '1';
            }, 120);
        }

        if (sommelierTitle) sommelierTitle.textContent = prod.name;
        if (sommelierTag) sommelierTag.textContent = `${prod.tag} • ${prod.origin}`;
        if (sommelierDesc) sommelierDesc.textContent = prod.desc;
        if (sommelierPrice) {
            sommelierPrice.setAttribute('data-usd', prod.priceUSD);
            sommelierPrice.textContent = formatPrice(prod.priceUSD);
        }

        const score = 96 + Math.floor(Math.random() * 4);
        if (sommelierScore) sommelierScore.textContent = `${score}% Match`;

        if (sommelierGlow) {
            sommelierGlow.style.backgroundColor = prod.radarColor;
        }

        if (window.teaAudio) window.teaAudio.playChime(784);
    }

    sommelierOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const question = opt.getAttribute('data-question');
            const val = opt.getAttribute('data-value');

            if (question && val) {
                sommelierAnswers[question] = val;
                document.querySelectorAll(`.sommelier-option[data-question="${question}"]`).forEach(o => {
                    o.classList.remove('selected');
                });
                opt.classList.add('selected');
                evaluateSommelierRecommendation();
            }
        });
    });

    if (sommelierAddBtn) {
        sommelierAddBtn.addEventListener('click', (e) => {
            addToCart(recommendedBlendId, e);
        });
    }

    // ==========================================
    // 12. 5-STAGE CRAFTSMANSHIP JOURNEY STEPPER
    // ==========================================
    const stageSteps = document.querySelectorAll('.stage-tracker-step');
    const stageDetailTitle = document.getElementById('stage-detail-title');
    const stageDetailDesc = document.getElementById('stage-detail-desc');
    const stageDetailTemp = document.getElementById('stage-detail-temp');
    const stageDetailTime = document.getElementById('stage-detail-time');
    const stageDetailIcon = document.getElementById('stage-detail-icon');

    const STAGE_DATA = {
        '1': {
            title: 'Stage 01: Dawn Plucking at 2,200m Peak',
            desc: 'Handpicked within a strictly timed 2-hour window right before direct sunlight dehydrates tender dew crystals.',
            temp: 'Temp: 14°C',
            time: 'Window: Dawn 05:00–07:00',
            icon: 'fa-mountain'
        },
        '2': {
            title: 'Stage 02: Solar Withering on Bamboo Screens',
            desc: 'Slow outdoor drying in mist-filtered sunlight triggers cellular dehydration and concentrates aromatic linalool and geraniol oils.',
            temp: 'Temp: 24°C',
            time: 'Duration: 4.5 Hours',
            icon: 'fa-sun'
        },
        '3': {
            title: 'Stage 03: Rhythmic Bamboo Bruising',
            desc: 'Gentle hand-tossing in shallow bamboo trays ruptures outer leaf cell walls, initiating delicate oxidation without tearing veins.',
            temp: 'Humidity: 85%',
            time: 'Cycle: 6 Rotations',
            icon: 'fa-spa'
        },
        '4': {
            title: 'Stage 04: Longan Charcoal Slow Wok Roast',
            desc: 'Flash-roasting in seasoned cast-iron woks over smokeless longan charcoal deactivates polyphenol oxidase, fixing emerald and amber hues.',
            temp: 'Wok Temp: 115°C',
            time: 'Duration: 18 Minutes',
            icon: 'fa-fire'
        },
        '5': {
            title: 'Stage 05: Zero-Oxygen Nitrogen Canning',
            desc: 'Displacing ambient atmosphere with medical-grade pure nitrogen within sealed brushed aluminum canisters locks in fresh spring aromatics.',
            temp: 'Oxygen: < 0.1%',
            time: 'Shelf Life: 24 Months',
            icon: 'fa-shield-halved'
        }
    };

    stageSteps.forEach(step => {
        step.addEventListener('click', () => {
            const stageNum = step.getAttribute('data-stage');
            const data = STAGE_DATA[stageNum];
            if (!data) return;

            stageSteps.forEach(s => s.classList.remove('active'));
            step.classList.add('active');

            if (stageDetailTitle) stageDetailTitle.textContent = data.title;
            if (stageDetailDesc) stageDetailDesc.textContent = data.desc;
            if (stageDetailTemp) stageDetailTemp.textContent = data.temp;
            if (stageDetailTime) stageDetailTime.textContent = data.time;
            if (stageDetailIcon) {
                stageDetailIcon.innerHTML = `<i class="fa-solid ${data.icon}"></i>`;
            }

            if (window.teaAudio) window.teaAudio.playChime(587.33);
        });
    });

    // ==========================================
    // 13. FLOATING ZEN SOUNDSCAPE MINI-PLAYER DOCK
    // ==========================================
    const dockPlayToggleBtn = document.getElementById('dock-play-toggle-btn');
    const dockPlayIcon = document.getElementById('dock-play-icon');
    const dockTrackName = document.getElementById('dock-track-name');
    const dockTrackSub = document.getElementById('dock-track-sub');
    const dockPrevTrackBtn = document.getElementById('dock-prev-track-btn');
    const dockNextTrackBtn = document.getElementById('dock-next-track-btn');
    const audioToggleBtns = document.querySelectorAll('.audio-toggle-btn');
    const audioEqualizers = document.querySelectorAll('.audio-equalizer');

    function updateAudioDockUI(isPlaying) {
        if (dockPlayIcon) {
            dockPlayIcon.className = isPlaying ? 'fa-solid fa-pause text-xs' : 'fa-solid fa-play text-xs ml-0.5';
        }

        audioToggleBtns.forEach(btn => {
            const label = btn.querySelector('.audio-label');
            if (isPlaying) {
                btn.classList.add('text-orange-400', 'border-orange-500/40');
                if (label) label.textContent = '5D Zen: Active';
            } else {
                btn.classList.remove('text-orange-400', 'border-orange-500/40');
                if (label) label.textContent = '5D Zen Soundscape';
            }
        });

        audioEqualizers.forEach(eq => {
            if (isPlaying) {
                eq.classList.add('audio-active');
            } else {
                eq.classList.remove('audio-active');
            }
        });
    }

    if (dockPlayToggleBtn) {
        dockPlayToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (window.teaAudio) {
                const state = window.teaAudio.toggleAmbience();
                updateAudioDockUI(state);
                showToast(
                    state ? '5D Audio Activated' : 'Audio Sanctuary Paused',
                    state ? `Now playing: ${window.teaAudio.getCurrentTrack().name}` : 'Soundscape has been muted.',
                    state ? 'fa-music' : 'fa-volume-xmark'
                );
            }
        });
    }

    if (dockPrevTrackBtn) {
        dockPrevTrackBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (window.teaAudio) {
                window.teaAudio.prevTrack();
                const cur = window.teaAudio.getCurrentTrack();
                if (dockTrackName) dockTrackName.textContent = cur.name;
                if (dockTrackSub) dockTrackSub.textContent = cur.subtitle;
                showToast('Track Switched', cur.name, 'fa-compact-disc');
            }
        });
    }

    if (dockNextTrackBtn) {
        dockNextTrackBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (window.teaAudio) {
                window.teaAudio.nextTrack();
                const cur = window.teaAudio.getCurrentTrack();
                if (dockTrackName) dockTrackName.textContent = cur.name;
                if (dockTrackSub) dockTrackSub.textContent = cur.subtitle;
                showToast('Track Switched', cur.name, 'fa-compact-disc');
            }
        });
    }

    audioToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (window.teaAudio) {
                const state = window.teaAudio.toggleAmbience();
                updateAudioDockUI(state);
                showToast(
                    state ? '5D Audio Activated' : 'Audio Sanctuary Paused',
                    state ? `Immersing in ${window.teaAudio.getCurrentTrack().name}.` : 'Soundscape has been muted.',
                    state ? 'fa-music' : 'fa-volume-xmark'
                );
            }
        });
    });

    if (window.teaAudio) {
        window.teaAudio.onChange(updateAudioDockUI);
        window.teaAudio.onTrackChange((track) => {
            if (dockTrackName) dockTrackName.textContent = track.name;
            if (dockTrackSub) dockTrackSub.textContent = track.subtitle;
        });
    }

    // ==========================================
    // 14. TASTING BOX (CART) DRAWER
    // ==========================================
    const cartToggleBtns = document.querySelectorAll('.cart-toggle-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartBadge = document.getElementById('cart-badge');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const checkoutBtn = document.getElementById('checkout-btn');

    function toggleCart(open) {
        if (!cartDrawer) return;
        if (open) {
            cartDrawer.classList.remove('translate-x-full');
            if (cartBackdrop) cartBackdrop.classList.remove('hidden', 'opacity-0');
            if (window.teaAudio) window.teaAudio.playChime(587.33);
        } else {
            cartDrawer.classList.add('translate-x-full');
            if (cartBackdrop) {
                cartBackdrop.classList.add('opacity-0');
                setTimeout(() => cartBackdrop.classList.add('hidden'), 300);
            }
        }
    }

    cartToggleBtns.forEach(btn => btn.addEventListener('click', () => toggleCart(true)));
    if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
    if (cartBackdrop) cartBackdrop.addEventListener('click', () => toggleCart(false));

    function updateCartUI() {
        if (!cartBadge || !cartItemsList || !cartSubtotal) return;

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
        if (totalItems > 0) {
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }

        if (cart.length === 0) {
            cartItemsList.innerHTML = `
                <div class="py-16 text-center space-y-4">
                    <div class="w-16 h-16 rounded-full bg-white/5 border border-white/10 mx-auto flex items-center justify-center text-neutral-400">
                        <i class="fa-solid fa-mug-hot text-2xl"></i>
                    </div>
                    <p class="text-neutral-400 text-sm">Your tasting box is empty.<br>Select a blend to begin tasting.</p>
                </div>
            `;
            cartSubtotal.textContent = formatPrice(0);
            return;
        }

        let subtotalUSD = 0;
        cartItemsList.innerHTML = cart.map((item, index) => {
            subtotalUSD += item.priceUSD * item.quantity;
            return `
                <div class="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all">
                    <img src="${item.image}" alt="${item.name}" class="w-14 h-14 object-contain rounded-lg bg-black/40 p-1">
                    <div class="flex-1 min-w-0">
                        <h4 class="font-bold text-sm text-white truncate">${item.name}</h4>
                        <p class="text-xs text-orange-400">${formatPrice(item.priceUSD)}</p>
                        <div class="flex items-center gap-3 mt-2">
                            <button class="cart-qty-btn w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-xs flex items-center justify-center text-white" data-action="decrease" data-index="${index}">-</button>
                            <span class="text-xs font-semibold">${item.quantity}</span>
                            <button class="cart-qty-btn w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-xs flex items-center justify-center text-white" data-action="increase" data-index="${index}">+</button>
                        </div>
                    </div>
                    <button class="cart-remove-btn text-neutral-400 hover:text-red-400 text-sm p-2" data-index="${index}" title="Remove Item">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        }).join('');

        cartSubtotal.textContent = formatPrice(subtotalUSD);

        cartItemsList.querySelectorAll('.cart-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.getAttribute('data-action');
                const idx = parseInt(btn.getAttribute('data-index'));
                if (action === 'increase') {
                    cart[idx].quantity += 1;
                } else if (action === 'decrease') {
                    cart[idx].quantity -= 1;
                    if (cart[idx].quantity <= 0) cart.splice(idx, 1);
                }
                updateCartUI();
            });
        });

        cartItemsList.querySelectorAll('.cart-remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cart.splice(idx, 1);
                updateCartUI();
                showToast('Removed Blend', 'Item removed from your tasting box.', 'fa-trash-can');
            });
        });
    }

    function addToCart(productId, event) {
        const prod = PRODUCTS[productId];
        if (!prod) return;

        const existing = cart.find(i => i.id === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: prod.id,
                name: prod.name,
                priceUSD: prod.priceUSD,
                image: prod.image,
                quantity: 1
            });
        }

        updateCartUI();

        if (window.teaAudio) {
            window.teaAudio.playChime(698.46);
            window.teaAudio.playPourSound(0.8);
        }

        if (event && event.clientX) {
            spawnTeaConfetti(event.clientX, event.clientY);
        } else {
            spawnTeaConfetti(window.innerWidth / 2, window.innerHeight / 2);
        }

        showToast('Added to Tasting Box', `${prod.name} has been added.`, 'fa-circle-check');
    }

    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.getAttribute('data-product-id');
            addToCart(id, e);
        });
    });

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', (e) => {
            if (cart.length === 0) {
                showToast('Empty Box', 'Please add artisanal teas before checkout.', 'fa-circle-exclamation');
                return;
            }
            if (window.teaAudio) window.teaAudio.playChime(880);
            spawnTeaConfetti(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
            showToast('Allocation Reserved!', 'Your single-origin tea box is scheduled for nitrogen packaging.', 'fa-box-open');
            cart.length = 0;
            updateCartUI();
            toggleCart(false);
        });
    }

    // ==========================================
    // 15. QUICK TASTING MODAL
    // ==========================================
    const productModal = document.getElementById('product-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalImage = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-name');
    const modalTag = document.getElementById('modal-tag');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalOrigin = document.getElementById('modal-origin');
    const modalTemp = document.getElementById('modal-temp');
    const modalSteep = document.getElementById('modal-steep');
    const modalCaffeineBar = document.getElementById('modal-caffeine-bar');
    const modalCaffeineText = document.getElementById('modal-caffeine-text');
    const modalNotesList = document.getElementById('modal-notes-list');
    const modalAddBtn = document.getElementById('modal-add-btn');
    const modalBrewBtn = document.getElementById('modal-brew-btn');

    let currentModalProductId = null;

    function openProductModal(productId) {
        const prod = PRODUCTS[productId];
        if (!prod || !productModal) return;

        currentModalProductId = productId;
        modalImage.src = prod.image;
        modalName.textContent = prod.name;
        modalTag.textContent = prod.tag;
        modalPrice.textContent = formatPrice(prod.priceUSD);
        modalDesc.textContent = prod.desc;
        modalOrigin.textContent = prod.origin;
        modalTemp.textContent = formatTemp(prod.tempC);
        modalSteep.textContent = prod.steepTime;
        modalCaffeineText.textContent = prod.caffeine;
        modalCaffeineBar.style.width = `${prod.caffeinePercent}%`;

        modalNotesList.innerHTML = prod.notes.map(note => `
            <span class="px-3 py-1 rounded-full bg-white/10 text-xs border border-white/15 text-orange-200">
                ${note}
            </span>
        `).join('');

        productModal.classList.remove('hidden');
        setTimeout(() => {
            productModal.classList.remove('opacity-0');
            productModal.querySelector('.modal-content').classList.remove('scale-95');
        }, 20);

        if (window.teaAudio) window.teaAudio.playChime(659.25);
    }

    function closeProductModal() {
        if (!productModal) return;
        productModal.classList.add('opacity-0');
        productModal.querySelector('.modal-content').classList.add('scale-95');
        setTimeout(() => {
            productModal.classList.add('hidden');
        }, 300);
    }

    document.querySelectorAll('.open-tasting-modal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-product-id');
            openProductModal(id);
        });
    });

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeProductModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeProductModal);

    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', (e) => {
            if (currentModalProductId) {
                addToCart(currentModalProductId, e);
                closeProductModal();
            }
        });
    }

    if (modalBrewBtn) {
        modalBrewBtn.addEventListener('click', () => {
            closeProductModal();
            const brewSection = document.getElementById('brewing-ritual-section');
            if (brewSection) {
                brewSection.scrollIntoView({ behavior: 'smooth' });
                selectBrewBlend(currentModalProductId);
            }
        });
    }

    // ==========================================
    // 16. VIRTUAL TEA BREWING SIMULATOR
    // ==========================================
    const brewBlendBtns = document.querySelectorAll('.brew-blend-btn');
    const brewTempSlider = document.getElementById('brew-temp-slider');
    const brewTempDisplay = document.getElementById('brew-temp-display');
    const brewTimeSlider = document.getElementById('brew-time-slider');
    const brewTimeDisplay = document.getElementById('brew-time-display');
    const startBrewBtn = document.getElementById('start-brew-btn');
    const brewKettleGlow = document.getElementById('brew-kettle-glow');
    const brewCupLiquid = document.getElementById('brew-cup-liquid');
    const brewTimerDisplay = document.getElementById('brew-timer-display');
    const brewStatusText = document.getElementById('brew-status-text');
    const brewAromaTag = document.getElementById('brew-aroma-tag');

    let isBrewing = false;
    let brewInterval = null;
    let selectedBrewId = 'green-tea';

    function selectBrewBlend(id) {
        selectedBrewId = id;
        const prod = PRODUCTS[id];
        if (!prod) return;

        brewBlendBtns.forEach(b => {
            if (b.getAttribute('data-blend') === id) {
                b.classList.add('border-orange-500', 'bg-orange-500/20');
                b.classList.remove('border-white/10', 'bg-white/5');
            } else {
                b.classList.remove('border-orange-500', 'bg-orange-500/20');
                b.classList.add('border-white/10', 'bg-white/5');
            }
        });

        if (brewAromaTag) {
            brewAromaTag.textContent = `Aroma: ${prod.aroma}`;
        }
    }

    brewBlendBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            selectBrewBlend(btn.getAttribute('data-blend'));
            if (window.teaAudio) window.teaAudio.playChime(523.25);
        });
    });

    if (brewTempSlider && brewTempDisplay) {
        brewTempSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            const formatted = formatTemp(val);
            brewTempDisplay.textContent = formatted;
            if (brewKettleGlow) {
                const intensity = (val - 60) / 40;
                brewKettleGlow.style.opacity = `${0.2 + intensity * 0.7}`;
            }
        });
    }

    if (brewTimeSlider && brewTimeDisplay) {
        brewTimeSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            brewTimeDisplay.textContent = `${val}s`;
        });
    }

    if (startBrewBtn) {
        startBrewBtn.addEventListener('click', () => {
            if (isBrewing) return;
            isBrewing = true;
            startBrewBtn.disabled = true;
            startBrewBtn.classList.add('opacity-50');

            const prod = PRODUCTS[selectedBrewId];
            const steepSeconds = parseInt(brewTimeSlider ? brewTimeSlider.value : 10);
            let remaining = steepSeconds;

            if (brewStatusText) brewStatusText.textContent = `Infusing ${prod.name}...`;
            if (brewTimerDisplay) brewTimerDisplay.textContent = `${remaining}s`;

            if (window.teaAudio) {
                window.teaAudio.playPourSound(2.2);
                window.teaAudio.playChime(440);
            }

            if (brewCupLiquid) {
                brewCupLiquid.style.height = '85%';
                brewCupLiquid.style.background = prod.liquidGradient || 'linear-gradient(to top, #15803d, #84cc16)';
            }

            brewInterval = setInterval(() => {
                remaining -= 1;
                if (brewTimerDisplay) brewTimerDisplay.textContent = `${remaining}s`;

                if (remaining <= 0) {
                    clearInterval(brewInterval);
                    isBrewing = false;
                    startBrewBtn.disabled = false;
                    startBrewBtn.classList.remove('opacity-50');
                    if (brewStatusText) brewStatusText.textContent = `✨ Master Steep Perfected! (${prod.notes[0]} & ${prod.notes[1]})`;
                    
                    if (window.teaAudio) {
                        window.teaAudio.playChime(880);
                        setTimeout(() => window.teaAudio.playChime(1046.5), 180);
                    }

                    const rect = startBrewBtn.getBoundingClientRect();
                    spawnTeaConfetti(rect.left + rect.width / 2, rect.top);

                    showToast(
                        'Cup of Zen Ready',
                        `${prod.name} has finished infusing at optimal golden ratio.`,
                        'fa-mug-hot'
                    );
                }
            }, 1000);
        });
    }

    // ==========================================
    // 17. RESPONSIVE TESTIMONIAL CAROUSEL
    // ==========================================
    const testimonials = [
        {
            name: 'Ilham Yuda',
            role: 'Luxury Hospitality Architect',
            avatar: './images/client.png',
            quote: '“The Uji Jade and Yunnan Golden tips transform our morning tea rituals into pure meditation. The aroma clarity is simply unapproachable.”'
        },
        {
            name: 'Mei-Ling Chen',
            role: 'Certified Master Tea Sommelier',
            avatar: './images/client.png',
            quote: '“Having judged tea competitions across Kyoto and Taipei, I can testify that The Tea House achieves the purest single-harvest extraction on the market.”'
        },
        {
            name: 'Julian Vance',
            role: 'Restaurateur & Connoisseur',
            avatar: './images/client.png',
            quote: '“From nitrogen sealing to the velvety Hokkaido cream blend, every detail breathes authentic craftsmanship. Our patrons are obsessed.”'
        }
    ];

    let currentTestimonialIdx = 0;
    const testCard = document.getElementById('testimonial-active-card');
    const testNameEl = document.getElementById('test-name');
    const testRoleEl = document.getElementById('test-role');
    const testQuoteEl = document.getElementById('test-quote');
    const testAvatarEl = document.getElementById('test-avatar');
    const prevTestBtn = document.getElementById('prev-testimonial-btn');
    const nextTestBtn = document.getElementById('next-testimonial-btn');
    const testDotsContainer = document.getElementById('testimonial-dots');

    function renderTestimonialDots() {
        if (!testDotsContainer) return;
        testDotsContainer.innerHTML = testimonials.map((_, i) => `
            <button class="w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentTestimonialIdx ? 'bg-white w-6' : 'bg-white/30 hover:bg-white/60'}" data-dot-idx="${i}" aria-label="Go to testimonial ${i + 1}"></button>
        `).join('');

        testDotsContainer.querySelectorAll('button').forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.getAttribute('data-dot-idx'));
                setTestimonial(idx);
            });
        });
    }

    function setTestimonial(idx) {
        currentTestimonialIdx = (idx + testimonials.length) % testimonials.length;
        const item = testimonials[currentTestimonialIdx];

        if (testCard) {
            testCard.style.opacity = '0';
            testCard.style.transform = 'translateY(6px)';

            setTimeout(() => {
                if (testNameEl) testNameEl.textContent = item.name;
                if (testRoleEl) testRoleEl.textContent = item.role;
                if (testQuoteEl) testQuoteEl.textContent = item.quote;
                if (testAvatarEl) testAvatarEl.src = item.avatar;

                testCard.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
                testCard.style.opacity = '1';
                testCard.style.transform = 'translateY(0)';
                renderTestimonialDots();
            }, 180);
        }

        if (window.teaAudio) window.teaAudio.playChime(587.33);
    }

    if (prevTestBtn) {
        prevTestBtn.addEventListener('click', () => setTestimonial(currentTestimonialIdx - 1));
    }

    if (nextTestBtn) {
        nextTestBtn.addEventListener('click', () => setTestimonial(currentTestimonialIdx + 1));
    }

    renderTestimonialDots();

    // ==========================================
    // 18. EDITORIAL GAZETTE QUICK-READ MODAL
    // ==========================================
    const articleModal = document.getElementById('article-modal');
    const articleModalBackdrop = document.getElementById('article-modal-backdrop');
    const closeArticleModalBtn = document.getElementById('close-article-modal-btn');
    const articleModalTitle = document.getElementById('article-modal-title');
    const articleModalCategory = document.getElementById('article-modal-category');
    const articleModalDate = document.getElementById('article-modal-date');
    const articleModalImage = document.getElementById('article-modal-image');
    const articleModalContent = document.getElementById('article-modal-content');

    function openArticleModal(articleId) {
        const article = ARTICLES[articleId];
        if (!article || !articleModal) return;

        articleModalTitle.textContent = article.title;
        articleModalCategory.textContent = article.category;
        articleModalDate.textContent = article.date;
        articleModalImage.src = article.image;
        articleModalContent.innerHTML = article.content;

        articleModal.classList.remove('hidden');
        setTimeout(() => {
            articleModal.classList.remove('opacity-0');
            articleModal.querySelector('.modal-content').classList.remove('scale-95');
        }, 20);

        if (window.teaAudio) window.teaAudio.playChime(659.25);
    }

    function closeArticleModal() {
        if (!articleModal) return;
        articleModal.classList.add('opacity-0');
        articleModal.querySelector('.modal-content').classList.add('scale-95');
        setTimeout(() => {
            articleModal.classList.add('hidden');
        }, 300);
    }

    document.querySelectorAll('.open-article-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-article-id');
            openArticleModal(id);
        });
    });

    if (closeArticleModalBtn) closeArticleModalBtn.addEventListener('click', closeArticleModal);
    if (articleModalBackdrop) articleModalBackdrop.addEventListener('click', closeArticleModal);

    document.querySelectorAll('.bookmark-article-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = btn.querySelector('i');
            const isBookmarked = icon.classList.contains('fa-solid');

            if (isBookmarked) {
                icon.className = 'fa-regular fa-bookmark text-neutral-400 text-xs';
                showToast('Removed from Reading List', 'Article removed from saved dispatches.', 'fa-bookmark');
            } else {
                icon.className = 'fa-solid fa-bookmark text-orange-400 text-xs';
                if (window.teaAudio) window.teaAudio.playChime(784);
                showToast('Saved to Reading List', 'Article bookmarked in your tea sanctuary.', 'fa-bookmark');
            }
        });
    });

    // ==========================================
    // 19. BENTO GRID ALTITUDE TOGGLE
    // ==========================================
    const bentoAltitudeBtn = document.getElementById('bento-altitude-toggle');
    if (bentoAltitudeBtn) {
        bentoAltitudeBtn.addEventListener('click', () => {
            const meter = document.getElementById('bento-altitude-val');
            if (meter) {
                const current = parseInt(meter.textContent);
                const next = current === 2200 ? 2600 : 2200;
                meter.textContent = `${next}m`;
                showToast('Altitude Shift', `Simulating micro-climate at ${next}m peak canopy.`, 'fa-mountain');
                if (window.teaAudio) window.teaAudio.playChime(587.33);
            }
        });
    }

    // ==========================================
    // 20. NEWSLETTER FORM SUBMISSION
    // ==========================================
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value.trim()) {
                const val = emailInput.value.trim();
                const btn = newsletterForm.querySelector('button');
                const rect = btn.getBoundingClientRect();
                spawnTeaConfetti(rect.left + rect.width / 2, rect.top);
                
                if (window.teaAudio) window.teaAudio.playChime(784);
                showToast(
                    'Welcome to the Tea Guild',
                    `Exclusive single-origin reserve invitations dispatched to ${val}.`,
                    'fa-envelope-open-text'
                );
                emailInput.value = '';
            }
        });
    }

    // ==========================================
    // 21. LIVE KYOTO CLOCK
    // ==========================================
    const kyotoTimeEl = document.getElementById('kyoto-time-ticker');
    function updateKyotoClock() {
        if (!kyotoTimeEl) return;
        try {
            const now = new Date();
            const options = { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
            const timeStr = new Intl.DateTimeFormat('en-US', options).format(now);
            kyotoTimeEl.textContent = `KYOTO SANCTUARY: ${timeStr} JST • FIRST FLUSH ALLOCATION LIVE`;
        } catch (e) {
            kyotoTimeEl.textContent = 'KYOTO SANCTUARY: BREWING LIVE';
        }
    }
    updateKyotoClock();
    setInterval(updateKyotoClock, 1000);

    // ==========================================
    // 22. SCROLL REVEAL ANIMATION
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    // Initial Setup
    setTheme(currentTheme, true);
    updateRadarDisplay('green-tea', true);
    updateAllPricesAndTemps();
});
