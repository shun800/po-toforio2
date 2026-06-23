gsap.registerPlugin(TextPlugin);

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. オープニングアニメーション (ブートシーケンス追加)
    // ==========================================
    const initOpeningAnimation = () => {
        const bootSequence = document.getElementById("boot-sequence");
        const bootContainer = document.getElementById("boot-code-container");
        
        if (!bootSequence || !bootContainer) {
            runNormalLoader();
            return;
        }

        const bootLogs = [
            "function initializeSystem() {",
            "    const core = new SystemCore();",
            "    core.bootProtocol('FOREVER');",
            "    return core.status;",
            "}",
            "",
            "async function connectDatabase() {",
            "    console.log('Connecting to mainframe...');",
            "    const db = await mongoose.connect(URI);",
            "    console.log('Database connected.');",
            "}",
            "",
            "const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });",
            "tl.to('.loader', { opacity: 0, duration: 1 });",
            "",
            "class WebCreator extends Human {",
            "    constructor() { super({ passion: true, speed: 'max' }); }",
            "    build() { return new Masterpiece(); }",
            "}",
            "",
            "// SECURE CONNECTION ESTABLISHED",
            "fetch('/api/v1/auth/token', { method: 'POST' })",
            "  .then(res => res.json())",
            "  .then(data => console.log(data));"
        ];

        let logIndex = 0;
        
        // スマートな縦列データストリーム演出 (Antigravity Blue Edition)
        const printLog = () => {
            if(logIndex < 45) { 
                const line = document.createElement('div');
                line.className = 'boot-line';
                
                let text = bootLogs[logIndex % bootLogs.length];
                
                // 多色ではなく、純粋なネオンブルーの濃淡で表現
                line.style.opacity = (Math.random() * 0.4 + 0.6).toString(); 
                
                line.innerHTML = text;
                
                // たまに強烈なハイライト（芯が白く、青く激しく光る）
                if (Math.random() > 0.9) {
                    line.classList.add('highlight');
                    line.style.opacity = "1";
                    if (Math.random() > 0.5) {
                        line.innerHTML = ">> EXECUTING DIRECTIVE: FOREVER ... [OK]";
                    }
                }
                
                // 上に積み上げる
                bootContainer.prepend(line);
                
                // 行数を保持（グラデーションマスクの中で消えていくように見える）
                if (bootContainer.children.length > 35) {
                    bootContainer.removeChild(bootContainer.lastChild);
                }
                
                logIndex++;
                setTimeout(printLog, 30); // 連続して滑らかに流す
            } else {
                // 最後に全体がスッと上に抜けて消える、スタイリッシュな引き際
                gsap.to(bootContainer, { 
                    y: -400, // 上へ飛んでいく
                    opacity: 0, 
                    duration: 0.5, 
                    ease: "power3.in" 
                });
                gsap.to(bootSequence, {
                    opacity: 0,
                    duration: 0.5,
                    delay: 0.3,
                    onComplete: () => {
                        bootSequence.style.display = 'none';
                        runNormalLoader();
                    }
                });
            }
        };

        const runNormalLoader = () => {
            const tl = gsap.timeline();
            tl.set("#loader-text", { text: "" })
            .to("#loader-text", { text: "Shun Arai_", duration: 1.5, ease: "none" })
            .to("#loader-text", { text: "Shun Arai", duration: 0.1 }, "+=0.3")
            .to("#loader-text", { opacity: 0, duration: 0.8, ease: "power2.inOut", delay: 0.5 })
            .to(".loader-overlay-left", { xPercent: -100, duration: 1.2, ease: "power4.inOut" }, "-=0.2")
            .to(".loader-overlay-right", { xPercent: 100, duration: 1.2, ease: "power4.inOut" }, "<")
            .set(".loader", { display: "none" })
            .set("body", { className: "" })
            .from(".sidebar", { x: -50, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.5")
            .from(".view.is-active", {
                opacity: 0, y: 20, duration: 1, ease: "power3.out",
                onComplete: () => {
                    gsap.to(".typing-subtitle", { text: "想いをかたちにする、Web制作者。", duration: 2, ease: "none" });
                }
            }, "-=0.8");
        };

        // ブートアニメーション開始
        printLog();
    };

    // ==========================================
    // 2. システム時計
    // ==========================================
    const initClock = () => {
        const clockEl = document.getElementById("sys-clock");
        if(!clockEl) return;

        setInterval(() => {
            const now = new Date();
            const h = String(now.getHours()).padStart(2, '0');
            const m = String(now.getMinutes()).padStart(2, '0');
            const s = String(now.getSeconds()).padStart(2, '0');
            clockEl.textContent = `${h}:${m}:${s}`;
        }, 1000);
    };

    // ==========================================
    // 3. ビュー切り替えロジック (SPA) & アニメーション
    // ==========================================
    const initNav = () => {
        const navBtns = document.querySelectorAll(".nav-btn");
        const views = document.querySelectorAll(".view");

        navBtns.forEach(btn => {
            btn.addEventListener("click", function() {
                if (this.classList.contains("is-active")) return;

                navBtns.forEach(b => b.classList.remove("is-active"));
                this.classList.add("is-active");

                const targetId = this.getAttribute("data-target");
                const currentView = document.querySelector(".view.is-active");
                
                gsap.to(currentView, {
                    opacity: 0,
                    duration: 0.3,
                    onComplete: () => {
                        currentView.classList.remove("is-active");
                        
                        const targetView = document.getElementById(targetId);
                        targetView.classList.add("is-active");
                        
                        // グリッチ風フェードイン
                        gsap.fromTo(targetView, 
                            { opacity: 0, scale: 0.98, filter: "blur(5px)" },
                            { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.5, ease: "power2.out" }
                        );

                        // WORKS画面が開かれた場合、ブロックを上から落とす
                        if(targetId === "view-works") {
                            gsap.fromTo(".work-card-wrapper", 
                                { y: -300, opacity: 0 },
                                { 
                                    y: 0, 
                                    opacity: 1, 
                                    duration: 0.8, 
                                    stagger: 0.1, 
                                    ease: "bounce.out" 
                                }
                            );
                        }
                    }
                });
            });
        });

        // HOME画面のCORE DIRECTIVEを押した時にABOUTへ遷移する処理
        const coreDirectiveBtn = document.querySelector('.core-directive');
        if(coreDirectiveBtn) {
            coreDirectiveBtn.addEventListener('click', () => {
                const aboutBtn = document.querySelector('.nav-btn[data-target="view-about"]');
                if(aboutBtn) aboutBtn.click(); // サイドバーのABOUTボタンをクリックしたことにする
            });
        }
    };

    // ==========================================
    // 3.5. WORKSのはてなブロック・ギミック
    // ==========================================
    const initMarioBlocks = () => {
        const blocks = document.querySelectorAll('.mario-block');
        
        blocks.forEach(block => {
            block.addEventListener('click', function() {
                const wrapper = this.parentElement;
                const content = wrapper.querySelector('.hidden-content');
                
                // ブロックが叩かれたアニメーション（上に跳ねて消える）
                gsap.to(this, {
                    y: -50,
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.out",
                    onComplete: () => {
                        this.style.display = "none";
                        // 中身を表示する
                        content.style.display = "block";
                        gsap.fromTo(content, 
                            { scale: 0.5, opacity: 0 },
                            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
                        );
                    }
                });
            });
        });
    };

    // ==========================================
    // 4. システムログ (ランダム生成)
    // ==========================================
    const initSystemLogs = () => {
        const logContent = document.querySelector(".log-content");
        if(!logContent) return;

        const logMessages = [
            "2026/04: 独立完了",
            "Status: コーヒー充電中...",
            "Error: 睡眠不足",
            "Warning: カロリー超過",
            "Loading Figma Data...",
            "Compiling SCSS...",
            "Pushing to GitHub...",
            "Deploying to Vercel...",
            "Running Lighthouse Audit",
            "ラーメン: 摂取完了",
            "バレーボール: 練習予定",
            "Client Response: APPROVED",
            "Optimization: Complete"
        ];

        setInterval(() => {
            // ランダムなメッセージを選択
            const msg = logMessages[Math.floor(Math.random() * logMessages.length)];
            
            // 新しいp要素を作成
            const p = document.createElement("p");
            p.textContent = `> ${msg}`;
            
            // たまにハイライト表示
            if(Math.random() > 0.7) {
                p.classList.add("highlight");
            }

            // 追加
            logContent.appendChild(p);

            // ログが5行を超えたら一番古いものを削除
            if(logContent.children.length > 5) {
                logContent.removeChild(logContent.firstElementChild);
            }
        }, 2500); // 2.5秒ごとに新しいログ
    };

    // ==========================================
    // 5. コードスクロール背景エフェクト
    // ==========================================
    const initCodeBg = () => {
        const container = document.getElementById("code-bg-container");
        if(!container) return;

        const codeSnippets = [
            "function initProtocol() { return sys.core.start(); }",
            "SELECT * FROM users WHERE auth = 'admin' AND status = 'ACTIVE';",
            "<div class='cyber-grid-layout' data-theme='dark'>",
            "import { gsap, ScrollTrigger } from 'gsap/all';",
            "// INITIALIZING SYSTEM RESOURCES... PLEASE WAIT...",
            "01100010 01101111 01110011 01110011 01101000 01100001 01100011 01101011",
            "const maxCapacity = 99.99; const sysLoad = calcLoad();",
            "sys.log('CONNECTING TO SECURE SERVER [192.168.0.1]...');",
            "width: calc(100% - 20px); box-shadow: 0 0 15px rgba(0,243,255,0.5);",
            "await fetch('/api/v1/auth/token', { method: 'POST', headers: { 'Content-Type': 'application/json' } });",
            "git push origin main --force && echo 'Deploy triggered'",
            "public static void main(String[] args) { System.out.println('Hello Cyber World'); }",
            "document.querySelectorAll('.view').forEach(v => v.classList.remove('is-active'));",
            "if (user.permissions.includes('ROOT_ACCESS')) { executeAdminTask(); }",
            "module.exports = { target: 'serverless', env: { API_KEY: process.env.API_KEY } };",
            "<span>ERROR: MEMORY OVERFLOW DETECTED IN MODULE 0x4A</span>",
            "sudo rm -rf /tmp/* && systemctl restart nginx",
            "border-radius: 4px; border: 1px solid var(--accent); backdrop-filter: blur(10px);",
            "try { const response = await axios.get(ENDPOINT); return response.data; } catch(e) { console.error(e); }",
            "docker run -d -p 8080:80 --name cyber-web nginx:alpine",
            "const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });",
            "INSERT INTO logs (timestamp, level, message) VALUES (NOW(), 'INFO', 'System Booted');",
            "npm install framer-motion three @react-three/fiber",
            "interface User { id: string; role: 'admin' | 'guest'; lastLogin: Date; }",
            "return ( <div className='container'> <Header /> <MainContent data={data} /> </div> );",
            "useEffect(() => { const timer = setInterval(tick, 1000); return () => clearInterval(timer); }, []);",
            "def calculate_trajectory(v_initial, angle): return (v_initial ** 2 * math.sin(2 * angle)) / 9.8",
            "git commit -m 'feat(dashboard): add neon blue mario blocks with glitch effects'",
            "grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); display: grid; gap: 40px;",
            "JSON.stringify({ requestType: 'INITIALIZE', payload: { userToken: 'xxxx-xxxx-xxxx' } });",
            "x = np.linspace(0, 10, 100); y = np.sin(x); plt.plot(x, y)",
            "console.warn('DEPRECATION WARNING: sys.core.start() will be removed in v2.0');",
            "chmod +x setup.sh && ./setup.sh --verbose --force",
            "background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,243,255,0.1) 2px, rgba(0,243,255,0.1) 4px);",
            "const db = await MongoClient.connect(url, { useNewUrlParser: true });",
            "export default function App() { return <DashboardLayout><CyberWorks /></DashboardLayout>; }",
            "var_dump($request->all()); die(); // DEBUG INFO",
            "SELECT COUNT(id) as total_users, DATE(created_at) as date FROM accounts GROUP BY date;",
            "ssh -i ~/.ssh/id_rsa admin@10.0.0.5 'tail -f /var/log/syslog'",
            "mix-blend-mode: screen; filter: drop-shadow(0 0 8px #00f3ff);",
            "setTimeout(() => { document.querySelector('.loader').style.display = 'none'; }, 2000);",
            "const hash = crypto.createHmac('sha256', secret).update(message).digest('hex');",
            "CREATE TABLE IF NOT EXISTS inventory (id INT AUTO_INCREMENT PRIMARY KEY, item_name VARCHAR(255));",
            "const [isActive, setIsActive] = useState(false); const handleToggle = () => setIsActive(!isActive);",
            "console.log('%c SYSTEM READY ', 'background: #00f3ff; color: #000; font-weight: bold;');",
            "curl -X POST https://api.example.com/v1/trigger -H 'Authorization: Bearer TOKEN' -d '{\"action\":\"deploy\"}'",
            "function decryptPayload(payload, key) { const decipher = crypto.createDecipher('aes-256-cbc', key); return decipher.update(payload, 'hex', 'utf8') + decipher.final('utf8'); }",
            "window.requestAnimationFrame(updateCanvas); ctx.clearRect(0, 0, width, height);",
            "transform: translate3d(0, -50px, 0) scale(1.05); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);",
            "class CyberComponent extends HTMLElement { constructor() { super(); this.attachShadow({mode: 'open'}); } }"
        ];

        // 画面の幅と密度に応じて生成するコード行の数を大幅に増やす（頻繁に流れるように）
        // 前回の数倍の要素を作成して深度（大小、透明度、速度）をつける
        const lineCount = 50; 

        for(let i = 0; i < lineCount; i++) {
            const line = document.createElement('div');
            line.className = 'code-line';
            
            // X座標は画面全体にランダム配置
            line.style.left = `${Math.random() * 100}vw`;
            
            // 奥（小さく、遅く、薄く）と手前（大きく、速く、濃く）のランダム設定
            const depth = Math.random(); // 0.0 ~ 1.0
            
            // フォントサイズ: 10px ~ 18px
            const fontSize = 10 + (depth * 8);
            line.style.fontSize = `${fontSize}px`;
            
            // 透明度: 0.1 ~ 0.5 (背景なので邪魔にならない程度)
            line.style.opacity = 0.1 + (depth * 0.4);

            // アニメーション速度: 15s(速い) ~ 45s(遅い)
            const duration = 45 - (depth * 30); 
            line.style.animationDuration = `${duration}s`;
            
            // ディレイ: -45s ~ 0s (最初から画面全体に散らばっている状態を作る)
            line.style.animationDelay = `-${Math.random() * 45}s`;
            
            // 非常に長いコードの羅列を作る（スニペットを3〜6個繋げる）
            let text = "";
            const snippetCount = Math.floor(Math.random() * 4) + 3;
            for(let j=0; j<snippetCount; j++) {
                text += codeSnippets[Math.floor(Math.random() * codeSnippets.length)] + "&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;";
            }
            line.innerHTML = text;

            container.appendChild(line);
        }
    };

    // 初期化実行
    initClock();
    initNav();
    initMarioBlocks();
    initSystemLogs();
    initCodeBg();
    initOpeningAnimation();
});
