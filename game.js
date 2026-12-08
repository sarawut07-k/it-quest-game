// IT Quest: The Lost System - Masterpiece Edition (game.js)

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 0. DOM Elements & Canvas Setup
    // ==========================================
    const startScreen = document.getElementById('start-screen');
    const levelSelectScreen = document.getElementById('level-select-screen');
    const gameContainer = document.getElementById('game-container');
    const startBtn = document.getElementById('start-btn');
    const levelSelectMenuBtn = document.getElementById('level-select-menu-btn');
    const profileMenuBtn = document.getElementById('profile-menu-btn');
    const historyMenuBtn = document.getElementById('history-menu-btn');
    const achievementMenuBtn = document.getElementById('achievement-menu-btn');
    const leaderboardMenuBtn = document.getElementById('leaderboard-menu-btn');
    const customizationMenuBtn = document.getElementById('customization-menu-btn');
    const customizationScreen = document.getElementById('customization-screen');
    const closeCustomizationX = document.getElementById('close-customization-x');
    const saveCustomBtn = document.getElementById('save-custom-btn');
    const customHairSelect = document.getElementById('custom-hair');
    const customOutfitSelect = document.getElementById('custom-outfit');
    const customHairColorSelect = document.getElementById('custom-haircolor');
    const menuAvatarPreview = document.getElementById('menu-avatar-preview');
    const modalAvatarPreview = document.getElementById('modal-avatar-preview');
    const newGameBtn = document.getElementById('new-game-btn');
    const pauseNewGameBtn = document.getElementById('pause-new-game-btn');
    const saveStatusText = document.getElementById('save-status-text');
    
    const closeLevelSelectX = document.getElementById('close-level-select-x');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    const profileScreen = document.getElementById('profile-screen');
    const closeProfileX = document.getElementById('close-profile-x');
    const closeProfileBtn = document.getElementById('close-profile-btn');
    const playerNameInput = document.getElementById('player-name-input');
    const saveNameBtn = document.getElementById('save-name-btn');

    const achievementScreen = document.getElementById('achievement-screen');
    const closeAchievementX = document.getElementById('close-achievement-x');
    const closeAchievementBtn = document.getElementById('close-achievement-btn');
    const achievementListContainer = document.getElementById('achievement-list-container');
    const achievementUnlockedRatio = document.getElementById('achievement-unlocked-ratio');

    const leaderboardScreen = document.getElementById('leaderboard-screen');
    const closeLeaderboardX = document.getElementById('close-leaderboard-x');
    const closeLeaderboardBtn = document.getElementById('close-leaderboard-btn');
    const leaderboardListContainer = document.getElementById('leaderboard-list-container');

    const historyScreen = document.getElementById('history-screen');
    const closeHistoryX = document.getElementById('close-history-x');
    const closeHistoryBtn = document.getElementById('close-history-btn');
    const historyListContainer = document.getElementById('history-list-container');
    const filterLevelSelect = document.getElementById('filter-level');
    const filterResultSelect = document.getElementById('filter-result');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    const statTotalGames = document.getElementById('stat-total-games');
    const statHighestScore = document.getElementById('stat-highest-score');
    const statTotalTime = document.getElementById('stat-total-time');

    const questScreen = document.getElementById('quest-screen');
    const closeQuestX = document.getElementById('close-quest-x');
    const closeQuestBtn = document.getElementById('close-quest-btn');
    const questListContainer = document.getElementById('quest-list-container');
    const hudQuestBtn = document.getElementById('hud-quest-btn');

    const inventoryScreen = document.getElementById('inventory-screen');
    const closeInventoryX = document.getElementById('close-inventory-x');
    const closeInventoryBtn = document.getElementById('close-inventory-btn');
    const hudInvBtn = document.getElementById('hud-inv-btn');
    const invChipCount = document.getElementById('inv-chip-count');
    const invCrystalCount = document.getElementById('inv-crystal-count');
    const invKeycardCount = document.getElementById('inv-keycard-count');

    const settingsMenuBtn = document.getElementById('settings-menu-btn');
    const helpMenuBtn = document.getElementById('help-menu-btn');
    const exitMenuBtn = document.getElementById('exit-menu-btn');
    
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsX = document.getElementById('close-settings-x');
    const closeSettingsBtn = document.getElementById('close-settings-btn');
    const soundToggle = document.getElementById('sound-toggle');
    const volumeSlider = document.getElementById('volume-slider');
    const particleToggle = document.getElementById('particle-toggle');
    const speedSelect = document.getElementById('speed-select');

    const helpModal = document.getElementById('help-modal');
    const closeHelpX = document.getElementById('close-help-x');
    const closeHelpBtn = document.getElementById('close-help-btn');
    const tutorialModal = document.getElementById('tutorial-modal');
    const tutorialStartBtn = document.getElementById('tutorial-start-btn');
    const questionProgressCount = document.getElementById('question-progress-count');
    const questionProgressBar = document.getElementById('question-progress-bar');
    const enemyProgressCount = document.getElementById('enemy-progress-count');
    const enemyProgressBar = document.getElementById('enemy-progress-bar');
    const exitProgressCount = document.getElementById('exit-progress-count');
    const missionPanel = document.getElementById('mission-panel');
    const missionPanelToggle = document.getElementById('mission-panel-toggle');

    // Keep the gameplay area clear by collapsing the mission tracker by default.
    // The player can expand it on demand using the small + / − control.
    function setMissionPanelCollapsed(collapsed) {
        if (!missionPanel || !missionPanelToggle) return;
        missionPanel.classList.toggle('is-collapsed', collapsed);
        missionPanelToggle.setAttribute('aria-expanded', String(!collapsed));
        missionPanelToggle.textContent = collapsed ? '＋' : '−';
        missionPanelToggle.title = collapsed ? 'แสดงรายละเอียดภารกิจ' : 'ย่อแผงภารกิจ';
    }

    if (missionPanel && missionPanelToggle) {
        setMissionPanelCollapsed(true);
        missionPanelToggle.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            const currentlyCollapsed = missionPanel.classList.contains('is-collapsed');
            setMissionPanelCollapsed(!currentlyCollapsed);
        });
    }

    const pauseScreen = document.getElementById('pause-screen');
    const resumeBtn = document.getElementById('resume-btn');
    const restartBtn = document.getElementById('restart-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');

    const puzzleModal = document.getElementById('puzzle-modal');
    const closeModalX = document.getElementById('close-modal-x');
    const puzzleOptionsContainer = document.getElementById('puzzle-options');
    const puzzleFeedbackBox = document.getElementById('puzzle-feedback-box');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackText = document.getElementById('feedback-text');
    const doorOpenActionBtn = document.getElementById('door-open-action-btn');
    const puzzleHeaderTitle = document.getElementById('puzzle-header-title');
    const puzzleQuestionElem = document.getElementById('puzzle-question');

    const npcDialogModal = document.getElementById('npc-dialog-modal');
    const npcNameTitle = document.getElementById('npc-name-title');
    const npcDialogText = document.getElementById('npc-dialog-text');
    const npcNextBtn = document.getElementById('npc-next-btn');
    const closeDialogX = document.getElementById('close-dialog-x');

    const victoryScreen = document.getElementById('victory-screen');
    const nextLevelBtn = document.getElementById('next-level-btn');
    const victoryMenuBtn = document.getElementById('victory-menu-btn');
    const victoryTitleText = document.getElementById('victory-title-text');
    const victorySubDesc = document.getElementById('victory-sub-desc');
    const summaryScoreVal = document.getElementById('summary-score-val');
    const summaryXpVal = document.getElementById('summary-xp-val');
    const summaryCoinVal = document.getElementById('summary-coin-val');
    const playerRankText = document.getElementById('player-rank-text');

    const grandCelebrationScreen = document.getElementById('grand-celebration-screen');
    const finalTotalScore = document.getElementById('final-total-score');
    const restartGrandBtn = document.getElementById('restart-grand-btn');

    const gameoverScreen = document.getElementById('gameover-screen');
    const retryBtn = document.getElementById('retry-btn');

    const missionText = document.getElementById('mission-text');
    const levelTitleHud = document.getElementById('level-title-hud');
    const interactPrompt = document.getElementById('interact-prompt');
    const promptText = document.getElementById('prompt-text');
    const interactKeyBadge = interactPrompt ? interactPrompt.querySelector('.key-badge') : null;
    const scoreValElem = document.getElementById('score-val');
    const xpValElem = document.getElementById('xp-val');
    const coinValElem = document.getElementById('coin-val');
    const hpHeartsContainer = document.getElementById('hp-hearts');
    const bossHud = document.getElementById('boss-hud');
    const bossHpBar = document.getElementById('boss-hp-bar');
    const bossPhaseText = document.getElementById('boss-phase-text');

    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Optional Sci-Fi Facility assets. The game remains playable if the pack is absent.
    // Copy the pack into assets/sci-fi-facility/ using these filenames, or update paths below.
    const gameAssets = {
        player: new Image(), tileset: new Image(), portal: new Image(),
        computer: new Image(), crates: new Image(), doodads: new Image(), guard: new Image()
    };
    const assetReady = Object.create(null);
    const assetPaths = {
        player: 'assets/sci-fi-facility/sci-fi-facility-asset-pack/the_kid_spritesheet.png',
        tileset: 'assets/sci-fi-facility/sci-fi-facility-asset-pack/tileset.png',
        portal: 'assets/sci-fi-facility/sci-fi-facility-asset-pack/portal_spritesheet.png',
        computer: 'assets/sci-fi-facility/sci-fi-facility-asset-pack/computer_spritesheet.png',
        crates: 'assets/sci-fi-facility/sci-fi-facility-asset-pack/crates_spritesheet.png',
        doodads: 'assets/sci-fi-facility/sci-fi-facility-asset-pack/doodads_spritesheet.png',
        guard: 'assets/sci-fi-facility/sci-fi-facility-asset-pack/guard_orange_spritesheet.png'
    };
    Object.entries(gameAssets).forEach(([key, img]) => {
        // Assign handlers before src to avoid cached-image race conditions.
        img.onload = () => {
            assetReady[key] = true;
            if (typeof updateAvatarPreviews === 'function') updateAvatarPreviews();
        };
        img.onerror = () => {
            assetReady[key] = false;
            console.info(`Optional asset not found: ${assetPaths[key]}; using built-in pixel art fallback.`);
        };
        img.src = assetPaths[key];
    });

    const playerCustom = { hair: 'default', outfit: 'blue', hairColor: '#f8fafc' };
    const outfitColors = { blue: '#2874d0', neon: '#18a878', red: '#c94152' };
    const levelThemes = {
        1: { floor: '#0b1728', grid: '#15304a', glow: '#27c6e8', accent: '#1e3a8a' },
        2: { floor: '#171b2c', grid: '#354059', glow: '#f59e0b', accent: '#374151' },
        3: { floor: '#10122b', grid: '#292b63', glow: '#a78bfa', accent: '#312e81' },
        4: { floor: '#071c2a', grid: '#0b4c61', glow: '#22d3ee', accent: '#164e63' },
        5: { floor: '#170e25', grid: '#4c1d45', glow: '#f472b6', accent: '#4a1942' },
        6: { floor: '#101a24', grid: '#25534d', glow: '#34d399', accent: '#14532d' },
        7: { floor: '#111827', grid: '#334155', glow: '#60a5fa', accent: '#1e40af' },
        8: { floor: '#1c1429', grid: '#51336b', glow: '#c084fc', accent: '#581c87' },
        9: { floor: '#101e25', grid: '#23615f', glow: '#2dd4bf', accent: '#134e4a' },
        10: { floor: '#210f1a', grid: '#6b253c', glow: '#fb7185', accent: '#7f1d1d' }
    };

    // ==========================================
    // 1. Persistent Data & Core Functions
    // ==========================================
    let score = 0;
    let xp = 0;
    let coins = 0;
    let completedLevels = [];
    let levelBestScores = {};
    let playerName = "SysAdmin";
    let totalCorrectAnswers = 0;

    function loadGameData() {
        try {
            const savedScore = localStorage.getItem('it_quest_score');
            const savedXp = localStorage.getItem('it_quest_xp');
            const savedCoins = localStorage.getItem('it_quest_coins');
            const savedUnlocked = localStorage.getItem('it_quest_unlocked');
            const savedCompleted = localStorage.getItem('it_quest_completed_levels');
            const savedScores = localStorage.getItem('it_quest_level_scores');
            const savedName = localStorage.getItem('it_quest_player_name');
            const savedCorrect = localStorage.getItem('it_quest_total_correct');

            score = (savedScore !== null && !isNaN(parseInt(savedScore))) ? parseInt(savedScore) : 0;
            xp = (savedXp !== null && !isNaN(parseInt(savedXp))) ? parseInt(savedXp) : 0;
            coins = (savedCoins !== null && !isNaN(parseInt(savedCoins))) ? parseInt(savedCoins) : 0;
            playerName = (savedName !== null && savedName.trim() !== '') ? savedName : "SysAdmin";
            totalCorrectAnswers = (savedCorrect !== null && !isNaN(parseInt(savedCorrect))) ? parseInt(savedCorrect) : 0;
            
            if (playerNameInput) playerNameInput.value = playerName;

            if (typeof LevelManager !== 'undefined') {
                LevelManager.unlockedLevel = (savedUnlocked !== null && !isNaN(parseInt(savedUnlocked))) ? Math.min(Math.max(parseInt(savedUnlocked), 1), 10) : 1;
            }
            
            if (savedCompleted) {
                const parsed = JSON.parse(savedCompleted);
                completedLevels = Array.isArray(parsed) ? parsed.map(Number).filter(n => n >= 1 && n <= 10) : [];
            } else {
                completedLevels = [];
            }

            if (savedScores) {
                const parsedScores = JSON.parse(savedScores);
                levelBestScores = (typeof parsedScores === 'object' && parsedScores !== null) ? parsedScores : {};
            } else {
                levelBestScores = {};
            }
        } catch (e) {
            score = 0;
            xp = 0;
            coins = 0;
            playerName = "SysAdmin";
            totalCorrectAnswers = 0;
            if (typeof LevelManager !== 'undefined') LevelManager.unlockedLevel = 1;
            completedLevels = [];
            levelBestScores = {};
            saveGameData();
        }
    }

    function saveGameData() {
        try {
            localStorage.setItem('it_quest_score', score);
            localStorage.setItem('it_quest_xp', xp);
            localStorage.setItem('it_quest_coins', coins);
            localStorage.setItem('it_quest_player_name', playerName);
            localStorage.setItem('it_quest_total_correct', totalCorrectAnswers);
            if (typeof LevelManager !== 'undefined') {
                localStorage.setItem('it_quest_unlocked', LevelManager.unlockedLevel);
            }
            localStorage.setItem('it_quest_completed_levels', JSON.stringify(completedLevels));
            localStorage.setItem('it_quest_level_scores', JSON.stringify(levelBestScores));
            LeaderboardManager.updateRecord();
        } catch (e) {}
    }

    // ==========================================
    // 2. Achievement System
    // ==========================================
    const AchievementManager = {
        achievements: {
            first_step: { id: 'first_step', title: 'First Step', desc: 'ผ่านด่านแรกสำเร็จ', icon: '🚀', reward: { xp: 50, coins: 20 }, unlocked: false },
            perfect_answer: { id: 'perfect_answer', title: 'Perfect Answer', desc: 'ตอบคำถามถูกต้องในด่านโดยไม่พลาด', icon: '🎯', reward: { xp: 80, coins: 30 }, unlocked: false },
            knowledge_seeker: { id: 'knowledge_seeker', title: 'Knowledge Seeker', desc: 'ตอบคำถามไอทีถูกต้องสะสมครบ 20 ข้อ', icon: '📚', reward: { xp: 150, coins: 50 }, unlocked: false },
            hw_expert: { id: 'hw_expert', title: 'Hardware Expert', desc: 'ผ่านด่าน Hardware Repair สำเร็จ', icon: '🔧', reward: { xp: 100, coins: 40 }, unlocked: false },
            net_master: { id: 'net_master', title: 'Network Master', desc: 'ผ่านด่าน Network Maze สำเร็จ', icon: '🌐', reward: { xp: 120, coins: 45 }, unlocked: false },
            cyber_guardian: { id: 'cyber_guardian', title: 'Cyber Guardian', desc: 'ผ่านด่าน Cyber Security สำเร็จ', icon: '🛡️', reward: { xp: 130, coins: 50 }, unlocked: false },
            collector: { id: 'collector', title: 'Collector', desc: 'เก็บ Data Chip ครบตามจำนวนในด่าน', icon: '💾', reward: { xp: 100, coins: 40 }, unlocked: false },
            quest_hero: { id: 'quest_hero', title: 'Quest Hero', desc: 'ทำภารกิจเสริมสำเร็จครบ 5 ภารกิจ', icon: '📜', reward: { xp: 200, coins: 80 }, unlocked: false },
            boss_slayer: { id: 'boss_slayer', title: 'Boss Slayer', desc: 'เอาชนะ Final Boss สำเร็จ', icon: '⚔️', reward: { xp: 500, coins: 150 }, unlocked: false },
            it_legend: { id: 'it_legend', title: 'IT Legend', desc: 'ผ่านครบทั้ง 10 ด่านของเกม', icon: '👑', reward: { xp: 1000, coins: 300 }, unlocked: false }
        },

        load() {
            try {
                const saved = JSON.parse(localStorage.getItem('it_quest_achievements'));
                if (saved) {
                    for (let id in saved) {
                        if (this.achievements[id]) {
                            this.achievements[id].unlocked = saved[id].unlocked || false;
                        }
                    }
                }
            } catch (e) {}
        },

        save() {
            const data = {};
            for (let id in this.achievements) {
                data[id] = { unlocked: this.achievements[id].unlocked };
            }
            localStorage.setItem('it_quest_achievements', JSON.stringify(data));
        },

        unlock(id) {
            const ach = this.achievements[id];
            if (!ach || ach.unlocked) return;

            ach.unlocked = true;
            xp += ach.reward.xp;
            coins += ach.reward.coins;
            this.save();
            saveGameData();

            // แสดงหน้าต่างแจ้งเตือนปลดล็อกความสำเร็จ
            alert(`🏆 ปลดล็อกความสำเร็จ: "${ach.title}"!\n✨ ${ach.desc}\nได้รับรางวัล: +${ach.reward.xp} XP, +${ach.reward.coins} Coins!`);
        },

        checkProgress(eventType, data) {
            if (completedLevels.includes(1)) this.unlock('first_step');
            if (completedLevels.includes(2)) this.unlock('hw_expert');
            if (completedLevels.includes(4)) this.unlock('net_master');
            if (completedLevels.includes(5)) this.unlock('cyber_guardian');
            if (completedLevels.includes(10)) this.unlock('boss_slayer');
            if (completedLevels.length >= 10) this.unlock('it_legend');

            if (totalCorrectAnswers >= 20) this.unlock('knowledge_seeker');
            
            let completedQuests = 0;
            if (typeof QuestManager !== 'undefined') {
                for (let qId in QuestManager.quests) {
                    if (QuestManager.quests[qId].status === 'Completed') completedQuests++;
                }
                if (completedQuests >= 5) this.unlock('quest_hero');
            }

            if (typeof InventoryManager !== 'undefined' && InventoryManager.dataChips >= 3) {
                this.unlock('collector');
            }

            if (eventType === 'perfect_level') {
                this.unlock('perfect_answer');
            }
        },

        getUnlockedCount() {
            let count = 0;
            for (let id in this.achievements) {
                if (this.achievements[id].unlocked) count++;
            }
            return count;
        },

        renderUI() {
            if (!achievementListContainer) return;
            achievementListContainer.innerHTML = '';
            
            let unlockedCount = 0;
            for (let id in this.achievements) {
                const ach = this.achievements[id];
                if (ach.unlocked) unlockedCount++;

                const card = document.createElement('div');
                card.className = `achievement-card cyber-border ${ach.unlocked ? 'unlocked' : ''}`;
                
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div style="display:flex; align-items:center; gap: 8px;">
                            <span style="font-size: 1.5rem;">${ach.icon}</span>
                            <div>
                                <strong style="color: ${ach.unlocked ? '#34d399' : '#38bdf8'}; font-size: 0.9rem;">${ach.title}</strong>
                                <p style="font-size: 0.78rem; color: #cbd5e1; margin: 2px 0;">${ach.desc}</p>
                            </div>
                        </div>
                        <span style="font-size: 0.75rem; font-family:'Orbitron'; color: ${ach.unlocked ? '#34d399' : '#94a3b8'}; font-weight:bold;">
                            ${ach.unlocked ? '✅ ปลดล็อกแล้ว' : '🔒 ล็อกอยู่'}
                        </span>
                    </div>
                    <div style="font-size: 0.72rem; color: #fbbf24; margin-top: 4px; text-align: right;">รางวัล: 💎+${ach.reward.xp} XP | 🪙+${ach.reward.coins} Coins</div>
                `;
                achievementListContainer.appendChild(card);
            }

            if (achievementUnlockedRatio) {
                achievementUnlockedRatio.textContent = `${unlockedCount}/10`;
            }
        }
    };

    AchievementManager.load();

    // ==========================================
    // 3. Local Leaderboard Manager
    // ==========================================
    const LeaderboardManager = {
        getRecords() {
            try {
                const saved = JSON.parse(localStorage.getItem('it_quest_local_leaderboard'));
                return Array.isArray(saved) ? saved : [];
            } catch (e) {
                return [];
            }
        },

        updateRecord() {
            let records = this.getRecords();
            const currentName = playerName || "SysAdmin";
            const currentScore = score || 0;
            const levelsDone = completedLevels.length;
            const today = new Date().toLocaleDateString('th-TH');

            let bestForUser = currentScore;
            let bestLevels = levelsDone;
            records.forEach(r => {
                if (r.name === currentName) {
                    bestForUser = Math.max(bestForUser, r.score || 0);
                    bestLevels = Math.max(bestLevels, r.levels || 0);
                }
            });
            records = records.filter(r => r.name !== currentName);
            records.push({
                name: currentName,
                score: bestForUser,
                levels: bestLevels,
                date: today
            });

            // เรียงลำดับจากคะแนนสูงสุดไปต่ำสุด
            records.sort((a, b) => b.score - a.score);
            if (records.length > 50) records = records.slice(0, 50);

            localStorage.setItem('it_quest_local_leaderboard', JSON.stringify(records));
        },

        renderUI() {
            if (!leaderboardListContainer) return;
            leaderboardListContainer.innerHTML = '';

            const records = this.getRecords();
            if (records.length === 0) {
                leaderboardListContainer.innerHTML = `<div style="text-align:center; color:#64748b; padding: 30px; font-size: 0.9rem;">ยังไม่มีข้อมูลอันดับในเครื่อง</div>`;
                return;
            }

            records.forEach((r, idx) => {
                const row = document.createElement('div');
                row.className = 'leaderboard-row cyber-border';
                
                let rankBadge = `#${idx + 1}`;
                let rankColor = '#38bdf8';
                if (idx === 0) { rankBadge = '👑 1'; rankColor = '#fbbf24'; }
                else if (idx === 1) { rankBadge = '🥈 2'; rankColor = '#cbd5e1'; }
                else if (idx === 2) { rankBadge = '🥉 3'; rankColor = '#f43f5e'; }

                row.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div style="display:flex; align-items:center; gap: 10px;">
                            <span style="font-family:'Orbitron'; font-weight:bold; color: ${rankColor}; font-size: 0.95rem; width: 35px;">${rankBadge}</span>
                            <strong style="color: #f8fafc; font-size: 0.9rem;">${r.name}</strong>
                        </div>
                        <span style="font-family:'Orbitron'; color: #fbbf24; font-weight:bold; font-size: 0.95rem;">⭐ ${r.score} PTS</span>
                    </div>
                    <div style="font-size: 0.75rem; color: #94a3b8; display: flex; justify-content: space-between; margin-top: 4px;">
                        <span>🗺️ เคลียร์แล้ว: ${r.levels} / 10 ด่าน</span>
                        <span>📅 ${r.date}</span>
                    </div>
                `;
                leaderboardListContainer.appendChild(row);
            });
        }
    };

    // ==========================================
    // 4. Play History Manager
    // ==========================================
    const HistoryManager = {
        records: [],
        totalPlayTimeSec: 0,
        currentSession: {
            startTime: null,
            level: 1,
            correctCount: 0,
            incorrectCount: 0,
            xpGained: 0,
            coinsGained: 0,
            scoreGained: 0,
            recorded: false
        },

        startSession(level) {
            this.currentSession = {
                startTime: Date.now(),
                level: level,
                correctCount: 0,
                incorrectCount: 0,
                xpGained: 0,
                coinsGained: 0,
                scoreGained: 0,
                recorded: false
            };
        },

        recordSession(result) {
            if (this.currentSession.recorded) return;
            this.currentSession.recorded = true;
            
            const durationSec = Math.floor((Date.now() - (this.currentSession.startTime || Date.now())) / 1000);
            this.totalPlayTimeSec += durationSec;
            
            const record = {
                date: new Date().toLocaleString('th-TH'),
                level: this.currentSession.level,
                score: this.currentSession.scoreGained,
                correct: this.currentSession.correctCount,
                incorrect: this.currentSession.incorrectCount,
                duration: durationSec,
                result: result,
                xp: this.currentSession.xpGained,
                coins: this.currentSession.coinsGained
            };

            this.records.unshift(record);
            if (this.records.length > 200) {
                this.records = this.records.slice(0, 200);
            }
            this.save();
            LeaderboardManager.updateRecord();
        },

        load() {
            try {
                const saved = JSON.parse(localStorage.getItem('it_quest_play_history'));
                if (Array.isArray(saved)) {
                    this.records = saved;
                    this.totalPlayTimeSec = this.records.reduce((acc, r) => acc + (r.duration || 0), 0);
                }
            } catch (e) {
                this.records = [];
                this.totalPlayTimeSec = 0;
            }
        },

        save() {
            localStorage.setItem('it_quest_play_history', JSON.stringify(this.records));
        },

        clear() {
            this.records = [];
            this.totalPlayTimeSec = 0;
            this.save();
        },

        renderUI() {
            if (!historyListContainer) return;
            historyListContainer.innerHTML = '';

            const lvlFilter = filterLevelSelect ? filterLevelSelect.value : 'all';
            const resFilter = filterResultSelect ? filterResultSelect.value : 'all';

            const filtered = this.records.filter(r => {
                if (lvlFilter !== 'all' && r.level.toString() !== lvlFilter) return false;
                if (resFilter !== 'all' && r.result !== resFilter) return false;
                return true;
            });

            const totalGames = this.records.length;
            const highestScore = totalGames > 0 ? Math.max(...this.records.map(r => r.score || 0)) : 0;

            if (statTotalGames) statTotalGames.textContent = totalGames;
            if (statHighestScore) statHighestScore.textContent = highestScore;
            if (statTotalTime) statTotalTime.textContent = `${this.totalPlayTimeSec}s`;

            if (filtered.length === 0) {
                historyListContainer.innerHTML = `<div style="text-align:center; color:#64748b; padding: 30px; font-size: 0.9rem;">ไม่พบประวัติการเล่นในเงื่อนไขนี้</div>`;
                return;
            }

            filtered.forEach(r => {
                const card = document.createElement('div');
                card.className = 'history-item-card cyber-border';
                
                let resColor = '#38bdf8';
                let resText = 'ผ่านด่าน (Victory)';
                if (r.result === 'Defeat') { resColor = '#ef4444'; resText = 'แพ้ (Defeat)'; }
                else if (r.result === 'Interrupted') { resColor = '#fbbf24'; resText = 'ออกกลางคัน (Interrupted)'; }

                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <strong style="color: #00f0ff; font-size: 0.9rem;">ด่านที่ ${r.level}</strong>
                        <span style="font-size: 0.72rem; color: ${resColor}; font-weight:bold;">${resText}</span>
                    </div>
                    <div style="font-size: 0.78rem; color: #94a3b8; display: flex; justify-content: space-between;">
                        <span>📅 ${r.date}</span>
                        <span>⏱️ เวลา: ${r.duration} วินาที</span>
                    </div>
                    <div style="font-size: 0.78rem; color: #cbd5e1; display: flex; justify-content: space-between; margin-top: 2px;">
                        <span>⭐ คะแนน: +${r.score} | ถูก: ${r.correct} / ผิด: ${r.incorrect}</span>
                        <span style="color: #fbbf24;">💎 +${r.xp}XP | 🪙 +${r.coins}</span>
                    </div>
                `;
                historyListContainer.appendChild(card);
            });
        }
    };

    HistoryManager.load();

    window.addEventListener('beforeunload', () => {
        if (gameState === 'PLAYING' && !HistoryManager.currentSession.recorded) {
            HistoryManager.recordSession('Interrupted');
        }
    });

    // ==========================================
    // 5. Inventory & Collectibles Manager
    // ==========================================
    const InventoryManager = {
        dataChips: 0,
        energyCrystals: 0,
        keycards: 0,
        collectedIds: [],

        load() {
            try {
                const inv = JSON.parse(localStorage.getItem('it_quest_inventory'));
                if (inv) {
                    this.dataChips = inv.dataChips || 0;
                    this.energyCrystals = inv.energyCrystals || 0;
                    this.keycards = inv.keycards || 0;
                    this.collectedIds = inv.collectedIds || [];
                }
            } catch (e) {
                this.reset();
            }
        },

        save() {
            localStorage.setItem('it_quest_inventory', JSON.stringify({
                dataChips: this.dataChips,
                energyCrystals: this.energyCrystals,
                keycards: this.keycards,
                collectedIds: this.collectedIds
            }));
        },

        reset() {
            this.dataChips = 0;
            this.energyCrystals = 0;
            this.keycards = 0;
            this.collectedIds = [];
            this.save();
        },

        updateUI() {
            if (invChipCount) invChipCount.textContent = this.dataChips;
            if (invCrystalCount) invCrystalCount.textContent = this.energyCrystals;
            if (invKeycardCount) invKeycardCount.textContent = this.keycards;
        }
    };

    // ==========================================
    // 6. Quest Manager (Side Quests)
    // ==========================================
    const QuestManager = {
        quests: {
            hw_repair: { id: 'hw_repair', title: 'ซ่อมแซมฮาร์ดแวร์พื้นฐาน', desc: 'พูดคุยกับ Computer Technician และตอบคำถามระบบฮาร์ดแวร์', status: 'Not Started', reward: { score: 30, xp: 50, coins: 15 } },
            chip_hunt: { id: 'chip_hunt', title: 'ตามหา Data Chip ที่หายไป', desc: 'สำรวจแผนหา Data Chip จำนวน 2 ชิ้นเก็บเข้า Inventory', status: 'Not Started', reward: { score: 40, xp: 60, coins: 20 } },
            net_check: { id: 'net_check', title: 'ตรวจสอบปัญหาเครือข่าย', desc: 'พูดคุยกับ Network Researcher เพื่อรับทราบการเชื่อมต่อ Router', status: 'Not Started', reward: { score: 35, xp: 50, coins: 15 } },
            phishing_detect: { id: 'phishing_detect', title: 'ตรวจจับฟิชชิ่งความปลอดภัย', desc: 'รับภารกิจจาก AI Guide เพื่อเรียนรู้ระบบป้องกันภัยไซเบอร์', status: 'Not Started', reward: { score: 45, xp: 70, coins: 25 } },
            data_recovery: { id: 'data_recovery', title: 'กู้คืนระบบและ Core สำคัญ', desc: 'เคลียร์ภารกิจสุดท้ายและพิชิตบอส Corrupted Core', status: 'Not Started', reward: { score: 100, xp: 150, coins: 50 } }
        },

        load() {
            try {
                const saved = JSON.parse(localStorage.getItem('it_quest_side_quests'));
                if (saved) {
                    for (let id in saved) {
                        if (this.quests[id]) {
                            this.quests[id].status = saved[id].status || 'Not Started';
                        }
                    }
                }
            } catch (e) {}
        },

        save() {
            const data = {};
            for (let id in this.quests) {
                data[id] = { status: this.quests[id].status };
            }
            localStorage.setItem('it_quest_side_quests', JSON.stringify(data));
        },

        reset() {
            for (let id in this.quests) {
                this.quests[id].status = 'Not Started';
            }
            this.save();
        },

        checkAutoProgress() {
            if (this.quests.chip_hunt.status === 'In Progress' && InventoryManager.dataChips >= 2) {
                this.completeQuest('chip_hunt');
            }
        },

        completeQuest(id) {
            const q = this.quests[id];
            if (!q || q.status === 'Completed') return;
            
            q.status = 'Completed';
            score += q.reward.score;
            xp += q.reward.xp;
            coins += q.reward.coins;
            saveGameData();
            this.save();
            updateHUD();
            AchievementManager.checkProgress();
            
            alert(`🎉 ภารกิจสำเร็จ: "${q.title}"!\nได้รับรางวัล: +${q.reward.score} PTS, +${q.reward.xp} XP, +${q.reward.coins} Coins`);
        },

        renderUI() {
            if (!questListContainer) return;
            questListContainer.innerHTML = '';
            for (let id in this.quests) {
                const q = this.quests[id];
                const card = document.createElement('div');
                card.className = 'quest-card';
                let statusColor = '#94a3b8';
                if (q.status === 'In Progress') statusColor = '#38bdf8';
                if (q.status === 'Completed') statusColor = '#34d399';

                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <strong style="color: #38bdf8; font-size: 0.95rem;">${q.title}</strong>
                        <span style="font-size: 0.75rem; font-family:'Orbitron'; color: ${statusColor}; font-weight:bold;">[${q.status}]</span>
                    </div>
                    <p style="font-size: 0.82rem; color: #cbd5e1; margin: 3px 0;">${q.desc}</p>
                    <div style="font-size: 0.75rem; color: #fbbf24;">รางวัล: ⭐${q.reward.score} | 💎${q.reward.xp}XP | 🪙${q.reward.coins}</div>
                `;
                questListContainer.appendChild(card);
            }
        }
    };

    // ==========================================
    // 7. NPC & Dialog Manager
    // ==========================================
    const NPCManager = {
        activeNpc: null,
        dialogIndex: 0,
        talkedNpcIds: [],

        npcsByLevel: {
            1: [{ id: 'npc_ai_1', name: '🤖 AI Guide (Alpha)', type: 'AI Guide', appearance: 'robot', accent: '#38bdf8', x: 200, y: 100, width: 32, height: 36,
                dialogs: ["สวัสดีผู้ดูแลระบบใหม่ ยินดีต้อนรับสู่ห้องคอมพิวเตอร์หลัก!", "ตอบคำถามทั้ง 3 เทอร์มินัลและกำจัดไวรัสที่เดินลาดตระเวนก่อนออกจากห้อง", "ระวังลิงก์หลอกลวงด้วยนะ ฉันมีภารกิจ Phishing ให้คุณช่วยดูแล"] ,
                onFinishDialog() {
                    if (QuestManager.quests.phishing_detect.status === 'Not Started') {
                        QuestManager.quests.phishing_detect.status = 'In Progress'; QuestManager.save();
                        alert('📜 รับภารกิจใหม่: ตรวจจับฟิชชิ่งความปลอดภัย!');
                    }
                }
            }],
            2: [{ id: 'npc_tech_2', name: '🔧 Tech Engineer (Bolt)', type: 'Computer Technician', appearance: 'engineer', accent: '#f59e0b', x: 550, y: 100, width: 32, height: 36,
                dialogs: ["ระบบฮาร์ดแวร์กำลังโอเวอร์โหลด ช่วยตรวจสอบชิ้นส่วนให้หน่อย", "ใช้ Space โจมตีบอทเสีย แล้วตรวจสอบจุดซ่อมทั้ง 3 จุด", "เก็บ Data Chip ระหว่างทางได้ด้วย"] ,
                onFinishDialog() {
                    if (QuestManager.quests.hw_repair.status === 'Not Started') { QuestManager.quests.hw_repair.status = 'In Progress'; QuestManager.save(); alert('📜 รับภารกิจใหม่: ซ่อมแซมฮาร์ดแวร์พื้นฐาน!'); }
                    if (QuestManager.quests.hw_repair.status === 'In Progress') QuestManager.completeQuest('hw_repair');
                }
            }],
            3: [{ id: 'npc_binary_3', name: '🧙 Binary Sage (Bit)', type: 'Binary Guide', appearance: 'hacker', accent: '#a78bfa', x: 205, y: 490, width: 32, height: 36,
                dialogs: ["ยินดีต้อนรับสู่ Binary World ที่ทุกอย่างถูกแทนด้วย 0 และ 1", "ศัตรูในด่านนี้เป็นข้อมูลผิดรูปแบบ ใช้ Space โจมตีจากด้านหน้า", "จำไว้ว่า 1010₂ มีค่าเท่ากับ 10₁₀"]
            }],
            4: [{ id: 'npc_net_4', name: '🌐 Network Researcher (Netra)', type: 'Network Researcher', appearance: 'network', accent: '#22d3ee', x: 650, y: 250, width: 32, height: 36,
                dialogs: ["สัญญาณเครือข่ายหลุดบ่อยมากเนื่องจากเราเตอร์เสียหาย", "ตรวจสอบ Router, DNS และ DHCP จากเทอร์มินัลทั้งสาม", "ระวัง Packet Thief ที่กำลังขโมยข้อมูลในเขาวงกต"] ,
                onFinishDialog() {
                    if (QuestManager.quests.net_check.status === 'Not Started') { QuestManager.quests.net_check.status = 'In Progress'; QuestManager.save(); alert('📜 รับภารกิจใหม่: ตรวจสอบปัญหาเครือข่าย!'); }
                    if (QuestManager.quests.net_check.status === 'In Progress') QuestManager.completeQuest('net_check');
                }
            }],
            5: [{ id: 'npc_security_5', name: '🛡️ Cyber Guard (Shield)', type: 'Security Specialist', appearance: 'security', accent: '#f472b6', x: 550, y: 490, width: 32, height: 36,
                dialogs: ["Firewalls ช่วยกรองการเชื่อมต่อ แต่ไม่สามารถป้องกันทุกภัยได้", "ระวัง Phisher และ Trojan อย่าให้สัมผัสตัวคุณ", "โจมตีด้วย Space และตอบคำถามให้ถูกต้อง"]
            }],
            6: [{ id: 'npc_coder_6', name: '💻 Code Runner (Loop)', type: 'Programmer', appearance: 'coder', accent: '#34d399', x: 170, y: 320, width: 32, height: 36,
                dialogs: ["ยินดีต้อนรับสู่ Coding Dungeon!", "ศัตรูที่นี่เป็นบั๊กของโปรแกรม ถ้าปล่อยไว้จะทำให้ระบบเสียหาย", "ตรวจสอบตัวแปร ลูป และเงื่อนไขให้ดี"]
            }],
            7: [{ id: 'npc_operator_7', name: '🧑‍🚀 OS Operator (Kernel)', type: 'System Operator', appearance: 'operator', accent: '#60a5fa', x: 570, y: 100, width: 32, height: 36,
                dialogs: ["ห้องควบคุม OS กำลังมี Process ผิดปกติ", "จัดการ Process Ghost แล้วตรวจสอบการจัดตาราง CPU", "อย่าลืมว่า Thread เป็นหน่วยการทำงานภายใน Process"]
            }],
            8: [{ id: 'npc_db_8', name: '📚 Database Archivist (Query)', type: 'Database Expert', appearance: 'archivist', accent: '#c084fc', x: 190, y: 490, width: 32, height: 36,
                dialogs: ["คลังข้อมูลนี้ถูกป้องกันโดย SQL Mimic และ Database Sentinel", "ใช้ Space จัดการศัตรู และจำ SELECT กับ WHERE ให้แม่น", "อย่าใช้ DROP TABLE กับข้อมูลที่ยังจำเป็น"]
            }],
            9: [{ id: 'npc_recovery_9', name: '🧑‍🔬 Recovery Specialist (Restore)', type: 'Data Recovery Expert', appearance: 'recovery', accent: '#2dd4bf', x: 550, y: 300, width: 32, height: 36,
                dialogs: ["ไฟล์บางส่วนเสียหาย แต่ยังมีโอกาสกู้คืนได้", "จัดการ Corrupted File และ Restore Wraith ก่อนออกจากพื้นที่", "หยุดเขียนข้อมูลใหม่ลงไดรฟ์ที่ต้องการกู้คืน"]
            }],
            10: [{ id: 'npc_mentor_10', name: '🧑‍🚀 Core Mentor (Nova)', type: 'Core Mentor', appearance: 'mentor', accent: '#fb7185', x: 180, y: 490, width: 32, height: 36,
                dialogs: ["นี่คือห้อง Core สุดท้าย จงตอบคำถามทั้งสามช่วงเพื่อปิดการทำงานของบอส", "ยังมี Core Drone คอยป้องกันสนามรบ ใช้ Space โจมตี", "คอยสังเกตจังหวะและอย่าให้พลังชีวิตหมดก่อนกู้คืนระบบ"]
            }]
        },
        load() {
            try {
                const saved = JSON.parse(localStorage.getItem('it_quest_talked_npcs'));
                if (Array.isArray(saved)) this.talkedNpcIds = saved;
            } catch (e) {
                this.talkedNpcIds = [];
            }
        },

        save() {
            localStorage.setItem('it_quest_talked_npcs', JSON.stringify(this.talkedNpcIds));
        },

        reset() {
            this.talkedNpcIds = [];
            this.save();
        }
    };

    // ==========================================
    // 8. Collectibles System per Level
    // ==========================================
    const CollectiblesManager = {
        itemsByLevel: {
            1: [
                { id: 'item_c1', type: 'chip', x: 300, y: 450, width: 24, height: 24 },
                { id: 'item_cr1', type: 'crystal', x: 650, y: 200, width: 24, height: 24 }
            ],
            3: [
                { id: 'item_c2', type: 'chip', x: 200, y: 300, width: 24, height: 24 },
                { id: 'item_k1', type: 'keycard', x: 500, y: 480, width: 24, height: 24 }
            ],
            5: [
                { id: 'item_c3', type: 'chip', x: 150, y: 150, width: 24, height: 24 },
                { id: 'item_cr2', type: 'crystal', x: 650, y: 450, width: 24, height: 24 }
            ]
        },

        getCurrentItems() {
            const list = this.itemsByLevel[LevelManager.currentLevel] || [];
            return list.filter(item => !InventoryManager.collectedIds.includes(item.id));
        }
    };

    // ==========================================
    // 9. Level Manager & Final Boss System
    // ==========================================
    const LevelManager = {
        currentLevel: 1,
        maxLevel: 10,
        unlockedLevel: 1,

        levelsData: {
            1: { title: "1. Computer Academy", mission: "สำรวจทั้ง 3 ส่วนของห้องแล็บและตอบคำถามเรื่อง CPU, RAM และ Storage", question: "อุปกรณ์ใดทำหน้าที่ประมวลผลข้อมูลหลักของคอมพิวเตอร์?", options: [{ label: "A) RAM", value: "RAM" }, { label: "B) CPU (Central Processing Unit)", value: "CPU" }, { label: "C) Keyboard", value: "Keyboard" }], answer: "CPU", feedback: "CPU ทำหน้าที่ประมวลผลคำสั่งและคำนวณข้อมูลหลัก" },
            2: { title: "2. Hardware Repair", mission: "ตรวจสอบ 3 จุดซ่อมฮาร์ดแวร์เพื่อวิเคราะห์ปัญหาคอมพิวเตอร์", question: "อุปกรณ์ใดทำหน้าที่เก็บข้อมูลสำรองแบบถาวรและมีความจุสูง?", options: [{ label: "A) RAM", value: "RAM" }, { label: "B) Cache", value: "Cache" }, { label: "C) SSD / Hard Disk", value: "SSD" }], answer: "SSD", feedback: "SSD ทำหน้าที่เก็บข้อมูลถาวรแม้ปิดเครื่อง" },
            3: { title: "3. Binary World", mission: "ถอดรหัสเลขฐานสองจาก 3 เทอร์มินัลเพื่อเปิดประตูห้องลับ", question: "ค่าของเลขฐานสอง '1010' ตรงกับเลขฐานสิบเท่ากับเท่าใด?", options: [{ label: "A) 8", value: "8" }, { label: "B) 10", value: "10" }, { label: "C) 12", value: "12" }], answer: "10", feedback: "1010 ในฐานสองเท่ากับ 10 ในฐานสิบ" },
            4: { title: "4. Network Maze", mission: "เชื่อมต่อเครือข่ายโดยตอบคำถามที่ 3 จุดตามเขาวงกต", question: "อุปกรณ์เครือข่ายใดทำหน้าที่เชื่อมต่อเครือข่ายต่างวงและหาเส้นทาง (Routing)?", options: [{ label: "A) Router", value: "Router" }, { label: "B) Hub", value: "Hub" }, { label: "C) Cable", value: "Cable" }], answer: "Router", feedback: "Router เลือกเส้นทางแพ็กเก็ตระหว่างเครือข่าย" },
            5: { title: "5. Cyber Security", mission: "ตรวจสอบ 3 จุดรักษาความปลอดภัยและป้องกันภัยไซเบอร์", question: "การกระทำใดเสี่ยงต่อการตกเป็นเหยื่อ Phishing มากที่สุด?", options: [{ label: "A) เปิดใช้ 2FA", value: "2FA" }, { label: "B) คลิกกลิงก์จากอีเมลแปลกปลอมแอบอ้างธนาคาร", value: "Phishing" }, { label: "C) อัปเดตซอฟต์แวร์", value: "Update" }], answer: "Phishing", feedback: "Phishing คือการหลอกลวงเพื่อขโมยรหัสผ่านผ่านอีเมลปลอม" },
            6: { title: "6. Coding Dungeon", mission: "แก้ปริศนาโปรแกรมมิ่ง 3 จุดในดันเจี้ยน", question: "โครงสร้างควบคุมแบบใดใช้สั่งให้โปรแกรมทำงานซ้ำ ๆ จนกว่าเงื่อนไขเป็นเท็จ?", options: [{ label: "A) If-Else", value: "If" }, { label: "B) Loop (While / For)", value: "Loop" }, { label: "C) Switch Case", value: "Switch" }], answer: "Loop", feedback: "Loop ใช้สำหรับทำงานชุดคำสั่งซ้ำ ๆ ตามเงื่อนไข" },
            7: { title: "7. OS Control Room", mission: "กู้คืนระบบปฏิบัติการโดยตรวจสอบเทอร์มินัล 3 จุด", question: "ซอฟต์แวร์ระบบหลักที่ทำหน้าที่จัดการฮาร์ดแวร์และจัดสรรทรัพยากรคืออะไร?", options: [{ label: "A) Operating System (OS)", value: "OS" }, { label: "B) Browser", value: "Browser" }, { label: "C) Antivirus", value: "Antivirus" }], answer: "OS", feedback: "OS บริหารจัดการทรัพยากรทั้งหมดของเครื่องคอมพิวเตอร์" },
            8: { title: "8. Database Vault", mission: "สืบค้นฐานข้อมูลผ่านเทอร์มินัล SQL 3 จุด", question: "คำสั่งมาตรฐานในภาษา SQL ข้อใดใช้สำหรับดึงข้อมูล (Query)?", options: [{ label: "A) INSERT INTO", value: "INSERT" }, { label: "B) SELECT ... FROM", value: "SELECT" }, { label: "C) DROP TABLE", value: "DROP" }], answer: "SELECT", feedback: "คำสั่ง SELECT ใช้สืบค้นข้อมูลจากตารางฐานข้อมูล" },
            9: { title: "9. Data Recovery", mission: "กู้คืนข้อมูลที่หายไปจาก 3 สถานีวิเคราะห์", question: "กระบวนการนำข้อมูลที่สูญหายหรือถูกลบกลับคืนมาเรียกว่าอะไร?", options: [{ label: "A) Data Recovery", value: "Recovery" }, { label: "B) Formatting", value: "Format" }, { label: "C) Defragmentation", value: "Defrag" }], answer: "Recovery", feedback: "Data Recovery คือกระบวนการกู้คืนไฟล์จากสื่อที่เสียหาย" },
            10: { 
                title: "10. Final Boss: The Corrupted Core", 
                mission: "เปิด Core Terminal ทั้ง 3 จุดตามลำดับเพื่อเอาชนะ Final Boss", 
                isBossLevel: true 
            }
        },

        getRankTitle(levelUnlocked) {
            if (levelUnlocked >= 10) return "👑 Master IT Architect";
            if (levelUnlocked >= 8) return "🛡️ Senior Cybersecurity Expert";
            if (levelUnlocked >= 5) return "⚡ Network & Systems Lead";
            if (levelUnlocked >= 3) return "💻 Hardware Tech Specialist";
            return "🧑‍💻 Junior SysAdmin";
        },

        saveProgress() {
            if (this.currentLevel >= this.unlockedLevel && this.currentLevel < this.maxLevel) {
                this.unlockedLevel = this.currentLevel + 1;
            }
            saveGameData();
            if (saveStatusText) {
                saveStatusText.textContent = `บันทึกด่านล่าสุด: ด่านที่ ${this.unlockedLevel}`;
            }
        },

        loadProgress() {
            loadGameData();
            this.currentLevel = Math.min(this.unlockedLevel, this.maxLevel);
        },

        resetProgress() {
            ['it_quest_score','it_quest_xp','it_quest_coins','it_quest_unlocked','it_quest_completed_levels','it_quest_level_scores','it_quest_player_name','it_quest_total_correct','it_quest_inventory','it_quest_side_quests','it_quest_talked_npcs','it_quest_achievements','it_quest_play_history','it_quest_local_leaderboard','it_quest_customization'].forEach(key => localStorage.removeItem(key));
            score = 0;
            xp = 0;
            coins = 0;
            completedLevels = [];
            levelBestScores = {};
            playerName = "SysAdmin";
            totalCorrectAnswers = 0;
            this.unlockedLevel = 1;
            this.currentLevel = 1;
            InventoryManager.reset();
            QuestManager.reset();
            NPCManager.reset();
            AchievementManager.load();
            saveGameData();
            if (saveStatusText) {
                saveStatusText.textContent = `บันทึกด่านล่าสุด: ด่านที่ 1`;
            }
        }
    };

    // Two additional questions per regular level. Original questions remain as question #1.
    const additionalQuestionsByLevel = {
        1: [
            { question: "หากเปิดหลายโปรแกรมพร้อมกันแล้วเครื่องช้าลง หน่วยความจำใดอาจมีไม่เพียงพอ?", options: [{label:"A) RAM",value:"RAM"},{label:"B) ROM",value:"ROM"},{label:"C) BIOS",value:"BIOS"}], answer:"RAM", feedback:"RAM เก็บข้อมูลและโปรแกรมที่กำลังใช้งาน หากมีไม่พอระบบอาจช้าลง" },
            { question: "ข้อใดเป็นอุปกรณ์จัดเก็บข้อมูลที่ไม่มีชิ้นส่วนเคลื่อนไหว?", options: [{label:"A) HDD",value:"HDD"},{label:"B) SSD",value:"SSD"},{label:"C) DVD drive",value:"DVD"}], answer:"SSD", feedback:"SSD ใช้หน่วยความจำแฟลช ไม่มีจานหมุนเหมือน HDD" }
        ],
        2: [
            { question: "คอมพิวเตอร์ไม่มีไฟติดเลย สิ่งใดควรตรวจสอบเป็นอันดับแรก?", options: [{label:"A) สายไฟและปลั๊ก",value:"POWER"},{label:"B) เปลี่ยนวอลเปเปอร์",value:"WALLPAPER"},{label:"C) ลบไฟล์เอกสาร",value:"FILES"}], answer:"POWER", feedback:"เริ่มจากแหล่งจ่ายไฟและสายเชื่อมต่อก่อนเปลี่ยนอุปกรณ์" },
            { question: "เครื่องเปิดติดแต่ไม่มีภาพบนจอ ควรตรวจสอบสิ่งใดก่อน?", options: [{label:"A) สายจอและช่อง Input",value:"DISPLAY"},{label:"B) ชื่อบัญชีผู้ใช้",value:"ACCOUNT"},{label:"C) ลำโพง",value:"SPEAKER"}], answer:"DISPLAY", feedback:"ตรวจสายภาพ การเลือก Input และการเชื่อมต่อจอก่อนวินิจฉัยส่วนอื่น" }
        ],
        3: [
            { question: "เลขฐานสอง 1111 มีค่าเท่ากับเลขฐานสิบเท่าใด?", options: [{label:"A) 13",value:"13"},{label:"B) 14",value:"14"},{label:"C) 15",value:"15"}], answer:"15", feedback:"1111₂ = 8 + 4 + 2 + 1 = 15₁₀" },
            { question: "เลขฐานสอง 10000 มีค่าเท่ากับเลขฐานสิบเท่าใด?", options: [{label:"A) 8",value:"8"},{label:"B) 16",value:"16"},{label:"C) 32",value:"32"}], answer:"16", feedback:"ตำแหน่งซ้ายสุดมีค่าน้ำหนัก 2⁴ จึงมีค่าเท่ากับ 16" }
        ],
        4: [
            { question: "บริการใดแปลงชื่อโดเมน เช่น example.com ให้เป็น IP Address?", options: [{label:"A) DNS",value:"DNS"},{label:"B) HDMI",value:"HDMI"},{label:"C) USB",value:"USB"}], answer:"DNS", feedback:"DNS ใช้ค้นหา IP Address ที่สัมพันธ์กับชื่อโดเมน" },
            { question: "บริการใดช่วยแจกจ่าย IP Address ให้เครื่องลูกข่ายโดยอัตโนมัติ?", options: [{label:"A) DHCP",value:"DHCP"},{label:"B) FTP",value:"FTP"},{label:"C) SMTP",value:"SMTP"}], answer:"DHCP", feedback:"DHCP ลดการกำหนด IP Address ด้วยมือและช่วยจัดการเครือข่าย" }
        ],
        5: [
            { question: "การยืนยันตัวตนแบบหลายปัจจัย (MFA) ช่วยเรื่องใด?", options: [{label:"A) เพิ่มชั้นการตรวจสอบตัวตน",value:"MFA"},{label:"B) เพิ่มความเร็วอินเทอร์เน็ต",value:"SPEED"},{label:"C) เพิ่มพื้นที่ดิสก์",value:"DISK"}], answer:"MFA", feedback:"MFA ใช้หลักฐานยืนยันตัวตนมากกว่าหนึ่งประเภทเพื่อลดความเสี่ยง" },
            { question: "ได้รับอีเมลเร่งให้กรอกรหัสผ่านผ่านลิงก์ที่ไม่รู้จัก ควรทำอย่างไร?", options: [{label:"A) คลิกทันที",value:"CLICK"},{label:"B) ตรวจสอบผู้ส่งและเข้าเว็บไซต์ทางการเอง",value:"VERIFY"},{label:"C) ส่งต่อรหัสผ่าน",value:"SHARE"}], answer:"VERIFY", feedback:"อย่าคลิกลิงก์น่าสงสัย ให้ตรวจสอบผู้ส่งและเปิดเว็บทางการด้วยตนเอง" }
        ],
        6: [
            { question: "ตัวแปรในโปรแกรมมีหน้าที่หลักอย่างไร?", options: [{label:"A) เก็บค่าข้อมูล",value:"STORE"},{label:"B) ระบายความร้อน CPU",value:"COOL"},{label:"C) เชื่อมสาย LAN",value:"LAN"}], answer:"STORE", feedback:"ตัวแปรเป็นชื่ออ้างอิงพื้นที่เก็บค่าที่โปรแกรมนำไปใช้ได้" },
            { question: "หากลูปไม่มีวันทำให้เงื่อนไขหยุดเป็นเท็จ จะเกิดปัญหาใด?", options: [{label:"A) Infinite loop",value:"INFINITE"},{label:"B) Syntax highlight",value:"HIGHLIGHT"},{label:"C) Backup",value:"BACKUP"}], answer:"INFINITE", feedback:"Infinite loop ทำให้ชุดคำสั่งทำงานซ้ำไม่สิ้นสุดจนกว่าจะถูกหยุดหรือโปรแกรมล้มเหลว" }
        ],
        7: [
            { question: "ระบบปฏิบัติการต้องทำอะไรเมื่อหลายโปรเซสต้องการใช้ CPU?", options: [{label:"A) จัดตารางเวลา CPU",value:"SCHEDULER"},{label:"B) เปลี่ยนชื่อไฟล์ทั้งหมด",value:"RENAME"},{label:"C) ปิดเครือข่ายเสมอ",value:"NETWORK"}], answer:"SCHEDULER", feedback:"ตัวจัดตารางเวลาของ OS เลือกโปรเซสหรือเธรดที่จะได้ใช้ CPU" },
            { question: "ข้อใดอธิบายความต่างระหว่าง Process กับ Thread ได้เหมาะสมที่สุด?", options: [{label:"A) Thread เป็นหน่วยทำงานภายใน Process",value:"THREAD"},{label:"B) Process คือสายสัญญาณเครือข่าย",value:"CABLE"},{label:"C) ทั้งสองคือไฟล์ภาพ",value:"IMAGE"}], answer:"THREAD", feedback:"Process เป็นโปรแกรมที่กำลังทำงาน ส่วน Thread เป็นหน่วยย่อยที่ทำงานภายใน Process" }
        ],
        8: [
            { question: "ต้องการเลือกเฉพาะแถวที่ Stock น้อยกว่า 5 ควรใช้คำสั่งใดร่วมกับ SELECT?", options: [{label:"A) WHERE Stock < 5",value:"WHERE"},{label:"B) ORDER TABLE",value:"ORDER_TABLE"},{label:"C) OPEN DATABASE",value:"OPEN"}], answer:"WHERE", feedback:"WHERE ใช้กรองแถวตามเงื่อนไขที่กำหนด" },
            { question: "คำสั่งใดใช้เพิ่มแถวข้อมูลใหม่ในตาราง SQL?", options: [{label:"A) INSERT INTO",value:"INSERT"},{label:"B) SELECT",value:"SELECT"},{label:"C) DROP",value:"DROP"}], answer:"INSERT", feedback:"INSERT INTO ใช้เพิ่มข้อมูลแถวใหม่ ส่วน DROP ใช้ลบวัตถุฐานข้อมูล" }
        ],
        9: [
            { question: "เมื่อเผลอลบไฟล์สำคัญ ควรทำอะไรเพื่อลดโอกาสกู้คืนไม่ได้?", options: [{label:"A) เขียนข้อมูลใหม่ลงไดรฟ์ต่อทันที",value:"WRITE"},{label:"B) หยุดใช้ไดรฟ์และหลีกเลี่ยงการเขียนทับ",value:"STOP"},{label:"C) ฟอร์แมตไดรฟ์",value:"FORMAT"}], answer:"STOP", feedback:"การเขียนข้อมูลทับพื้นที่เดิมอาจลดโอกาสกู้คืนไฟล์" },
            { question: "แนวทางใดช่วยลดผลกระทบจากการสูญหายของข้อมูลได้ดีที่สุด?", options: [{label:"A) สำรองข้อมูลเป็นประจำและทดสอบการกู้คืน",value:"BACKUP"},{label:"B) เก็บไฟล์ไว้ที่เดียว",value:"SINGLE"},{label:"C) ปิดการอัปเดตทั้งหมด",value:"UPDATES"}], answer:"BACKUP", feedback:"ควรมีสำเนาสำรองแยกจากต้นฉบับ และทดสอบว่าสามารถกู้คืนได้จริง" }
        ]
    };
    for (let level = 1; level <= 9; level++) {
        const data = LevelManager.levelsData[level];
        if (data && data.question) {
            data.questions = [{ question: data.question, options: data.options, answer: data.answer, feedback: data.feedback }, ...(additionalQuestionsByLevel[level] || [])];
        }
    }

    loadGameData();
    LevelManager.currentLevel = LevelManager.unlockedLevel;
    if (saveStatusText) {
        saveStatusText.textContent = `บันทึกด่านล่าสุด: ด่านที่ ${LevelManager.unlockedLevel}`;
    }
    InventoryManager.load();
    InventoryManager.updateUI();
    QuestManager.load();
    NPCManager.load();

    function drawAvatarArt(targetCtx, x, y, scale, faceDirection = 'down') {
        const s = scale;
        const hairColor = playerCustom.hairColor || '#f8fafc';
        const outfit = outfitColors[playerCustom.outfit] || outfitColors.blue;
        // Pixel-art avatar fallback assembled from crisp rectangles (not a single square).
        targetCtx.save();
        targetCtx.imageSmoothingEnabled = false;
        targetCtx.translate(x, y);
        targetCtx.scale(s, s);
        targetCtx.fillStyle = 'rgba(0,0,0,.35)';
        targetCtx.fillRect(4, 32, 24, 3);
        // legs and boots
        targetCtx.fillStyle = '#152744'; targetCtx.fillRect(8, 25, 6, 7); targetCtx.fillRect(18, 25, 6, 7);
        targetCtx.fillStyle = '#8bdcf0'; targetCtx.fillRect(7, 30, 7, 3); targetCtx.fillRect(18, 30, 7, 3);
        // arms and torso
        targetCtx.fillStyle = outfit; targetCtx.fillRect(5, 14, 6, 12); targetCtx.fillRect(21, 14, 6, 12);
        targetCtx.fillStyle = outfit; targetCtx.fillRect(9, 13, 14, 14);
        targetCtx.fillStyle = '#081322'; targetCtx.fillRect(12, 16, 8, 6);
        targetCtx.fillStyle = '#67e8f9'; targetCtx.fillRect(13, 17, 6, 2);
        targetCtx.fillStyle = '#e2e8f0'; targetCtx.fillRect(12, 22, 8, 2);
        // face
        targetCtx.fillStyle = '#f2c6a0'; targetCtx.fillRect(10, 5, 12, 10);
        targetCtx.fillStyle = '#172033';
        if (faceDirection === 'left') targetCtx.fillRect(11, 9, 2, 2);
        else if (faceDirection === 'right') targetCtx.fillRect(19, 9, 2, 2);
        else if (faceDirection !== 'up') { targetCtx.fillRect(12, 9, 2, 2); targetCtx.fillRect(18, 9, 2, 2); }
        // hair / helmet
        if (playerCustom.hair === 'helmet') {
            targetCtx.fillStyle = '#94a3b8'; targetCtx.fillRect(8, 3, 16, 7);
            targetCtx.fillStyle = '#22d3ee'; targetCtx.fillRect(10, 8, 12, 2);
        } else {
            targetCtx.fillStyle = hairColor;
            if (playerCustom.hair === 'spiky') {
                targetCtx.fillRect(9, 2, 4, 4); targetCtx.fillRect(13, 0, 4, 5); targetCtx.fillRect(17, 2, 5, 4); targetCtx.fillRect(10, 5, 12, 3);
            } else targetCtx.fillRect(9, 2, 14, 5);
        }
        // backpack + pixel highlights
        targetCtx.fillStyle = '#334155'; targetCtx.fillRect(4, 16, 4, 9);
        targetCtx.fillStyle = '#fbbf24'; targetCtx.fillRect(14, 24, 4, 2);
        targetCtx.restore();
    }

    function updateAvatarPreviews() {
        [menuAvatarPreview, modalAvatarPreview].forEach(el => {
            if (!el) return;
            el.innerHTML = '';
            const canvasPreview = document.createElement('canvas');
            canvasPreview.width = 40; canvasPreview.height = 40;
            canvasPreview.style.width = '100%'; canvasPreview.style.height = '100%';
            canvasPreview.style.imageRendering = 'pixelated';
            const pctx = canvasPreview.getContext('2d');
            pctx.imageSmoothingEnabled = false;
            pctx.clearRect(0, 0, 40, 40);
            if (assetReady.player && gameAssets.player.naturalWidth >= 16 && gameAssets.player.naturalHeight >= 16) {
                const cell = 16;
                pctx.drawImage(gameAssets.player, 0, 0, cell, cell, 4, 2, 32, 36);
                pctx.globalAlpha = 0.45;
                pctx.fillStyle = outfitColors[playerCustom.outfit] || outfitColors.blue;
                pctx.fillRect(13, 17, 14, 8);
                pctx.globalAlpha = 1;
                if (playerCustom.hair !== 'helmet') {
                    pctx.fillStyle = playerCustom.hairColor || '#f8fafc';
                    pctx.fillRect(13, 4, 12, 3);
                    if (playerCustom.hair === 'spiky') {
                        pctx.fillRect(14, 1, 3, 4); pctx.fillRect(19, 0, 3, 5); pctx.fillRect(24, 2, 3, 3);
                    }
                } else {
                    pctx.fillStyle = '#94a3b8'; pctx.fillRect(11, 3, 18, 8);
                    pctx.fillStyle = '#22d3ee'; pctx.fillRect(13, 8, 14, 2);
                }
            } else {
                drawAvatarArt(pctx, 4, 3, 1, 'down');
            }
            el.appendChild(canvasPreview);
        });
    }

    function loadCustomization() {
        try {
            const saved = JSON.parse(localStorage.getItem('it_quest_customization') || 'null');
            if (saved) {
                playerCustom.hair = saved.hair || 'default';
                playerCustom.outfit = saved.outfit || 'blue';
                playerCustom.hairColor = saved.hairColor || '#f8fafc';
            }
        } catch (_) {}
        if (customHairSelect) customHairSelect.value = playerCustom.hair;
        if (customOutfitSelect) customOutfitSelect.value = playerCustom.outfit;
        if (customHairColorSelect) customHairColorSelect.value = playerCustom.hairColor;
        updateAvatarPreviews();
    }
    loadCustomization();

    if (customizationMenuBtn && customizationScreen) customizationMenuBtn.addEventListener('click', () => {
        loadCustomization(); customizationScreen.classList.remove('hidden');
    });
    if (closeCustomizationX && customizationScreen) closeCustomizationX.addEventListener('click', () => customizationScreen.classList.add('hidden'));
    if (saveCustomBtn && customizationScreen) saveCustomBtn.addEventListener('click', () => {
        if (customHairSelect) playerCustom.hair = customHairSelect.value;
        if (customOutfitSelect) playerCustom.outfit = customOutfitSelect.value;
        if (customHairColorSelect) playerCustom.hairColor = customHairColorSelect.value;
        try { localStorage.setItem('it_quest_customization', JSON.stringify(playerCustom)); } catch (_) {}
        updateAvatarPreviews(); customizationScreen.classList.add('hidden');
    });
    [customHairSelect, customOutfitSelect, customHairColorSelect].forEach(el => {
        if (el) el.addEventListener('change', () => {
            if (customHairSelect) playerCustom.hair = customHairSelect.value;
            if (customOutfitSelect) playerCustom.outfit = customOutfitSelect.value;
            if (customHairColorSelect) playerCustom.hairColor = customHairColorSelect.value;
            updateAvatarPreviews();
        });
    });

    const BossManager = {
        active: false,
        phase: 1,
        maxHp: 3,
        currentHp: 3,
        questions: {
            1: {
                title: "Boss Phase 1: Hardware Overload",
                question: "หน่วยความจำใดมีความเร็วในการเข้าถึงข้อมูลสูงที่สุดในคอมพิวเตอร์?",
                options: [{ label: "A) RAM", value: "RAM" }, { label: "B) CPU Cache", value: "Cache" }, { label: "C) Hard Disk", value: "HDD" }],
                answer: "Cache",
                feedback: "CPU Cache เป็นหน่วยความจำที่อยู่ใกล้ซีพียูที่สุดและเร็วที่สุด"
            },
            2: {
                title: "Boss Phase 2: Network Breach",
                question: "โปรโตคอลใดใช้สำหรับการรับส่งเว็บเพจที่ปลอดภัยเข้ารหัสด้วย TLS/SSL?",
                options: [{ label: "A) HTTP", value: "HTTP" }, { label: "B) HTTPS", value: "HTTPS" }, { label: "C) FTP", value: "FTP" }],
                answer: "HTTPS",
                feedback: "HTTPS ป้องกันการดักฟังข้อมูลบนเครือข่าย"
            },
            3: {
                title: "Boss Phase 3: Core Shutdown",
                question: "คำสั่งรีเซ็ตค่าระบบปฏิบัติการหรือกู้คืนระบบความปลอดภัยสูงสุดเรียกว่าอะไร?",
                options: [{ label: "A) System Restore / Core Purge", value: "Restore" }, { label: "B) Format All", value: "Format" }, { label: "C) Shutdown Force", value: "Shutdown" }],
                answer: "Restore",
                feedback: "System Restore คืนค่าระบบกลับสู่สถานะปลอดภัยและขจัด Core ที่ติดไวรัส"
            }
        },
        start() {
            this.active = true;
            this.phase = 1;
            this.currentHp = this.maxHp;
            if (bossHud) bossHud.classList.remove('hidden');
            this.updateHud();
        },
        updateHud() {
            if (bossHpBar) {
                const pct = (this.currentHp / this.maxHp) * 100;
                bossHpBar.style.width = `${pct}%`;
            }
            if (bossPhaseText) {
                const phaseNames = ["ช่วงที่ 1: Hardware Overload", "ช่วงที่ 2: Network Breach", "ช่วงที่ 3: Core Shutdown"];
                bossPhaseText.textContent = phaseNames[this.phase - 1];
            }
        },
        reset() {
            this.active = false;
            this.phase = 1;
            this.currentHp = this.maxHp;
            if (bossHud) bossHud.classList.add('hidden');
        }
    };

    // ==========================================
    // 10. Web Audio API Sound Manager
    // ==========================================
    const SoundManager = {
        ctx: null,
        init() {
            if (!this.ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                this.ctx = new AudioCtx();
            }
        },
        getVolume() {
            return volumeSlider ? parseFloat(volumeSlider.value) : 0.7;
        },
        playTone(freqStart, freqEnd, type, duration, gainVal) {
            if (soundToggle && !soundToggle.checked) return;
            this.init();
            if (this.ctx.state === 'suspended') this.ctx.resume();

            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freqStart, now);
            if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);

            const currentVol = this.getVolume() * gainVal;
            gainNode.gain.setValueAtTime(currentVol, now);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + duration);
        },
        playClick() { this.playTone(500, 800, 'sine', 0.04, 0.08); },
        playCorrect() {
            if (soundToggle && !soundToggle.checked) return;
            this.init();
            if (this.ctx.state === 'suspended') this.ctx.resume();
            const now = this.ctx.currentTime;
            const vol = this.getVolume();
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.07);
                gain.gain.setValueAtTime(0.1 * vol, now + idx * 0.07);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.15);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now + idx * 0.07);
                osc.stop(now + idx * 0.07 + 0.15);
            });
        },
        playWrong() { this.playTone(140, 80, 'sawtooth', 0.2, 0.12); },
        playDoor() { this.playTone(200, 600, 'sine', 0.3, 0.1); },
        playItem() { this.playTone(600, 1200, 'sine', 0.12, 0.1); },
        playBossHit() { this.playTone(180, 50, 'square', 0.15, 0.15); },
        playVictory() {
            if (soundToggle && !soundToggle.checked) return;
            this.init();
            if (this.ctx.state === 'suspended') this.ctx.resume();
            const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51];
            const now = this.ctx.currentTime;
            const vol = this.getVolume();
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'square';
                osc.frequency.setValueAtTime(freq, now + idx * 0.1);
                gain.gain.setValueAtTime(0.1 * vol, now + idx * 0.1);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 0.25);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now + idx * 0.1);
                osc.stop(now + idx * 0.1 + 0.25);
            });
        }
    };

    // ==========================================
    // 11. Level Select & UI Modals
    // ==========================================
    function renderLevelSelectGrid() {
        const grid = document.getElementById('level-grid');
        if (!grid) return;
        grid.innerHTML = '';

        for (let i = 1; i <= 10; i++) {
            const isUnlocked = i <= LevelManager.unlockedLevel;
            const isCompleted = completedLevels.includes(i);
            const bestScore = levelBestScores[i] || 0;

            const card = document.createElement('div');
            card.style.cssText = `
                background: ${isUnlocked ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.6)'};
                border: 1.5px solid ${isUnlocked ? '#00f0ff' : '#475569'};
                border-radius: 8px;
                padding: 12px 8px;
                text-align: center;
                cursor: ${isUnlocked ? 'pointer' : 'not-allowed'};
                transition: all 0.2s;
            `;

            if (isUnlocked) {
                card.onclick = () => {
                    SoundManager.playClick();
                    LevelManager.currentLevel = i;
                    levelSelectScreen.classList.remove('active');
                    gameContainer.classList.add('active');
                    initGame();
                };
            }

            let titleTxt = (i === 10) ? "Final Boss" : `ด่าน ${i}`;
            let content = `<div style="font-family: 'Orbitron'; font-weight: bold; font-size: 0.85rem; color: ${isUnlocked ? '#38bdf8' : '#64748b'};">${titleTxt}</div>`;
            if (!isUnlocked) {
                content += `<div style="font-size: 1.3rem; margin-top: 6px;">🔒</div>`;
            } else {
                if (isCompleted) {
                    content += `<div style="font-size: 1rem; color: #34d399; margin-top: 4px;">✅</div>`;
                    content += `<div style="font-size: 0.7rem; color: #fbbf24; margin-top: 2px; font-family: 'Orbitron';">⭐ ${bestScore}</div>`;
                } else {
                    content += `<div style="font-size: 1rem; color: #38bdf8; margin-top: 4px;">⭐</div>`;
                    content += `<div style="font-size: 0.7rem; color: #94a3b8; margin-top: 2px;">พร้อมลุย</div>`;
                }
            }
            card.innerHTML = content;
            grid.appendChild(card);
        }
    }

    function updateProfileModal() {
        const playerLevel = Math.floor(xp / 300) + 1;
        const xpIntoLevel = xp % 300;
        const xpRequired = 300;
        const xpPercent = Math.min(Math.floor((xpIntoLevel / xpRequired) * 100), 100);

        const highestScore = HistoryManager.records.length > 0 ? Math.max(...HistoryManager.records.map(r => r.score || 0)) : score;
        let completedQuestsCount = 0;
        for (let qId in QuestManager.quests) {
            if (QuestManager.quests[qId].status === 'Completed') completedQuestsCount++;
        }

        document.getElementById('profile-rank').textContent = LevelManager.getRankTitle(LevelManager.unlockedLevel);
        document.getElementById('profile-level').textContent = playerLevel;
        document.getElementById('profile-xp').textContent = xpIntoLevel;
        document.getElementById('profile-next-xp').textContent = xpRequired;
        document.getElementById('profile-xp-bar').style.width = `${xpPercent}%`;
        document.getElementById('profile-coins').textContent = coins;
        document.getElementById('profile-total-score').textContent = score;
        document.getElementById('profile-highest-score').textContent = highestScore;
        document.getElementById('profile-completed-count').textContent = completedLevels.length;
        document.getElementById('profile-quests-count').textContent = completedQuestsCount;
        document.getElementById('profile-achievements-count').textContent = AchievementManager.getUnlockedCount();
        document.getElementById('profile-play-time').textContent = HistoryManager.totalPlayTimeSec;
    }

    // Save Name Button Listener
    if (saveNameBtn && playerNameInput) {
        saveNameBtn.addEventListener('click', () => {
            SoundManager.playClick();
            const newName = playerNameInput.value.trim();
            if (newName !== '') {
                playerName = newName;
                saveGameData();
                alert(`💾 บันทึกชื่อผู้เล่นเป็น "${playerName}" เรียบร้อยแล้ว!`);
            } else {
                alert('⚠️ กรุณากรอกชื่อผู้เล่นที่ไม่ว่างเปล่า');
            }
        });
    }

    // Game state variables
    let gameState = 'START';
    let animationFrameId = null;
    let hp = 4;

    const player = {
        x: 120,
        y: 120,
        width: 32,
        height: 36,
        speed: 3.2,
        direction: 'down',
        walkFrame: 0,
        animTimer: 0,
        isMoving: false
    };

    const walls = [
        { x: 0, y: 0, width: 800, height: 45 },
        { x: 0, y: 555, width: 800, height: 45 },
        { x: 0, y: 0, width: 40, height: 600 },
        { x: 760, y: 0, width: 40, height: 600 },
        { x: 240, y: 140, width: 320, height: 35 },
        { x: 240, y: 380, width: 40, height: 180 }
    ];

    const furniture = [
        { x: 60, y: 55, width: 110, height: 40, type: 'server' },
        { x: 620, y: 55, width: 110, height: 40, type: 'server' }
    ];

    // Each regular level has three separate terminals placed in different areas.
    // The active question is selected by the terminal, not by a shared central computer.
    const questionStations = [
        { index: 0, id: 'node-1', x: 100, y: 245, width: 44, height: 48, interactRange: 57, label: 'NODE 1' },
        { index: 1, id: 'node-2', x: 365, y: 205, width: 44, height: 48, interactRange: 57, label: 'NODE 2' },
        { index: 2, id: 'node-3', x: 610, y: 360, width: 44, height: 48, interactRange: 57, label: 'NODE 3' }
    ];
    const door = { x: 720, y: 430, width: 40, height: 90, isOpen: false };

    // Each level has its own themed patrol enemies. They are drawn in native pixel art
    // so the game stays playable without extra paid assets.
    const enemySpawnsByLevel = {
        1: [{ type: 'virus', name: 'VIRUS', x: 300, y: 300, axis: 'x', range: 28, hp: 1, speed: 1.0 }, { type: 'bug', name: 'GLITCH BUG', x: 525, y: 470, axis: 'y', range: 22, hp: 1, speed: 1.15 }],
        2: [{ type: 'drone', name: 'FAULTY DRONE', x: 185, y: 320, axis: 'y', range: 23, hp: 2, speed: 1.25 }, { type: 'sparkbot', name: 'SPARK BOT', x: 520, y: 295, axis: 'x', range: 24, hp: 1, speed: 1.35 }],
        3: [{ type: 'binary', name: 'BIT PHANTOM', x: 180, y: 465, axis: 'x', range: 25, hp: 2, speed: 1.2 }, { type: 'bitbug', name: 'BIT BUG', x: 520, y: 300, axis: 'y', range: 24, hp: 1, speed: 1.35 }],
        4: [{ type: 'packet', name: 'PACKET THIEF', x: 180, y: 320, axis: 'x', range: 25, hp: 2, speed: 1.3 }, { type: 'routerbot', name: 'ROGUE ROUTER', x: 520, y: 470, axis: 'y', range: 23, hp: 2, speed: 1.15 }],
        5: [{ type: 'phisher', name: 'PHISHER', x: 190, y: 320, axis: 'y', range: 22, hp: 2, speed: 1.25 }, { type: 'trojan', name: 'TROJAN GUARD', x: 520, y: 295, axis: 'x', range: 24, hp: 2, speed: 1.15 }],
        6: [{ type: 'codebug', name: 'CODE BUG', x: 180, y: 465, axis: 'x', range: 25, hp: 2, speed: 1.35 }, { type: 'loopbot', name: 'LOOP BOT', x: 530, y: 300, axis: 'y', range: 24, hp: 2, speed: 1.1 }],
        7: [{ type: 'processghost', name: 'PROCESS GHOST', x: 180, y: 320, axis: 'y', range: 24, hp: 2, speed: 1.15 }, { type: 'kernelbot', name: 'KERNEL BOT', x: 530, y: 470, axis: 'x', range: 25, hp: 3, speed: 1.2 }],
        8: [{ type: 'sqlmimic', name: 'SQL MIMIC', x: 180, y: 465, axis: 'x', range: 24, hp: 2, speed: 1.25 }, { type: 'dbsentinel', name: 'DB SENTINEL', x: 530, y: 300, axis: 'y', range: 22, hp: 3, speed: 1.1 }],
        9: [{ type: 'corruptfile', name: 'CORRUPT FILE', x: 190, y: 320, axis: 'y', range: 24, hp: 2, speed: 1.25 }, { type: 'restorewraith', name: 'RESTORE WRAITH', x: 530, y: 470, axis: 'x', range: 25, hp: 3, speed: 1.15 }],
        10: [{ type: 'coredrone', name: 'CORE DRONE', x: 205, y: 470, axis: 'x', range: 22, hp: 2, speed: 1.35 }]
    };

    const enemyPalette = {
        virus: { body: '#7e22ce', light: '#e879f9', eye: '#fef08a' }, bug: { body: '#166534', light: '#4ade80', eye: '#fef08a' },
        drone: { body: '#334155', light: '#f59e0b', eye: '#f87171' }, sparkbot: { body: '#92400e', light: '#fbbf24', eye: '#fff7ed' },
        binary: { body: '#5b21b6', light: '#c4b5fd', eye: '#f0abfc' }, bitbug: { body: '#312e81', light: '#a78bfa', eye: '#fef08a' },
        packet: { body: '#155e75', light: '#22d3ee', eye: '#fef08a' }, routerbot: { body: '#164e63', light: '#67e8f9', eye: '#f87171' },
        phisher: { body: '#831843', light: '#f472b6', eye: '#fde68a' }, trojan: { body: '#7f1d1d', light: '#fb7185', eye: '#fef08a' },
        codebug: { body: '#14532d', light: '#4ade80', eye: '#fef08a' }, loopbot: { body: '#064e3b', light: '#34d399', eye: '#fef08a' },
        processghost: { body: '#1e3a8a', light: '#60a5fa', eye: '#f8fafc' }, kernelbot: { body: '#1d4ed8', light: '#93c5fd', eye: '#fef08a' },
        sqlmimic: { body: '#581c87', light: '#c084fc', eye: '#fef08a' }, dbsentinel: { body: '#4c1d95', light: '#a78bfa', eye: '#fef08a' },
        corruptfile: { body: '#134e4a', light: '#2dd4bf', eye: '#fef08a' }, restorewraith: { body: '#115e59', light: '#5eead4', eye: '#f8fafc' },
        coredrone: { body: '#881337', light: '#fb7185', eye: '#fef08a' }
    };

    const EnemyManager = {
        enemies: [],
        reset() {
            const blueprints = enemySpawnsByLevel[LevelManager.currentLevel] || [];
            this.enemies = blueprints.map((seed, index) => ({
                ...seed,
                id: `L${LevelManager.currentLevel}-enemy-${index + 1}`,
                homeX: seed.x, homeY: seed.y,
                width: 30, height: 28,
                maxHp: seed.hp, alive: true,
                phase: index * 1.7 + LevelManager.currentLevel * 0.41,
                lastDamagedAt: 0
            }));
            attackCooldownUntil = 0;
            attackAnimationUntil = 0;
            playerInvulnerableUntil = 0;
            lastEnemyCollisionDamageAt = 0;
            exitEnemyNoticeAt = 0;
        },
        alive() { return this.enemies.filter(enemy => enemy.alive); },
        aliveCount() { return this.alive().length; },
        nearest(x, y, maxDistance = 100) {
            let found = null, closest = maxDistance;
            for (const enemy of this.enemies) {
                if (!enemy.alive) continue;
                const distance = Math.hypot(x - (enemy.x + enemy.width / 2), y - (enemy.y + enemy.height / 2));
                if (distance < closest) { closest = distance; found = enemy; }
            }
            return found;
        },
        update(now) {
            for (const enemy of this.enemies) {
                if (!enemy.alive) continue;
                const movement = Math.sin(now / 1000 * enemy.speed + enemy.phase) * enemy.range;
                if (enemy.axis === 'y') { enemy.x = enemy.homeX; enemy.y = enemy.homeY + movement; }
                else { enemy.x = enemy.homeX + movement; enemy.y = enemy.homeY; }
            }
        }
    };

    function updateMissionTracker() {
        const questionsDone = solvedStationIndexes.size;
        const questionTotal = questionStations.length;
        const enemies = EnemyManager.enemies || [];
        const enemiesRemaining = enemies.filter(enemy => enemy.alive).length;
        const enemiesTotal = enemies.length;
        const enemiesDefeated = enemiesTotal - enemiesRemaining;

        if (questionProgressCount) questionProgressCount.textContent = `${questionsDone}/${questionTotal}`;
        if (questionProgressBar) questionProgressBar.style.width = `${Math.min(100, questionsDone / Math.max(1, questionTotal) * 100)}%`;
        if (enemyProgressCount) enemyProgressCount.textContent = `${enemiesRemaining}/${enemiesTotal}`;
        if (enemyProgressBar) enemyProgressBar.style.width = `${enemiesTotal ? enemiesDefeated / enemiesTotal * 100 : 100}%`;
        if (exitProgressCount) {
            if (!door.isOpen) exitProgressCount.textContent = 'ล็อกอยู่';
            else if (enemiesRemaining > 0) exitProgressCount.textContent = `กำจัดศัตรูอีก ${enemiesRemaining}`;
            else exitProgressCount.textContent = 'พร้อมออก';
        }
    }

    let puzzleSolved = false;
    let puzzleActive = false;
    let npcDialogActive = false;
    let currentQuestionIndex = 0; // Index of the terminal currently being answered.
    let solvedStationIndexes = new Set();
    let puzzleNextAction = 'retry';
    let questionAnswered = false;
    let particles = [];
    let effectTick = 0;
    let attackCooldownUntil = 0;
    let attackAnimationUntil = 0;
    let playerInvulnerableUntil = 0;
    let lastEnemyCollisionDamageAt = 0;
    let exitEnemyNoticeAt = 0;
    const keys = {};

    // Keyboard Inputs
    window.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
            e.preventDefault();
        }
        const k = e.key.toLowerCase();
        keys[k] = true;
        keys[e.key] = true;

        if (e.code === 'Space' && gameState === 'PLAYING' && !puzzleActive && !npcDialogActive && !e.repeat) {
            e.preventDefault();
            attackPlayer();
        }

        if (e.key === 'Escape') {
            SoundManager.playClick();
            if (gameState === 'PLAYING') pauseGame();
            else if (gameState === 'PAUSED') resumeGame();
        }

        if (k === 'q' && gameState === 'PLAYING' && !puzzleActive && !npcDialogActive) {
            SoundManager.playClick();
            QuestManager.renderUI();
            questScreen.classList.remove('hidden');
        }

        if (k === 'i' && gameState === 'PLAYING' && !puzzleActive && !npcDialogActive) {
            SoundManager.playClick();
            InventoryManager.updateUI();
            inventoryScreen.classList.remove('hidden');
        }

        if (k === 'e' && gameState === 'PLAYING' && !puzzleActive && !npcDialogActive) {
            handleInteractionKey();
        }

        if ((k === 'e' || e.key === 'Enter') && npcDialogActive) {
            advanceNpcDialog();
        }
    });

    window.addEventListener('keyup', (e) => {
        const k = e.key.toLowerCase();
        keys[k] = false;
        keys[e.key] = false;
    });

    // Event Listeners for UI & Modals
    startBtn.addEventListener('click', () => {
        SoundManager.playClick();
        LevelManager.loadProgress();
        startScreen.classList.remove('active');
        gameContainer.classList.add('active');
        initGame();
    });

    achievementMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        AchievementManager.renderUI();
        achievementScreen.classList.remove('hidden');
    });
    closeAchievementX.addEventListener('click', () => { SoundManager.playClick(); achievementScreen.classList.add('hidden'); });
    closeAchievementBtn.addEventListener('click', () => { SoundManager.playClick(); achievementScreen.classList.add('hidden'); });

    leaderboardMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        LeaderboardManager.updateRecord();
        LeaderboardManager.renderUI();
        leaderboardScreen.classList.remove('hidden');
    });
    closeLeaderboardX.addEventListener('click', () => { SoundManager.playClick(); leaderboardScreen.classList.add('hidden'); });
    closeLeaderboardBtn.addEventListener('click', () => { SoundManager.playClick(); leaderboardScreen.classList.add('hidden'); });

    historyMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        HistoryManager.renderUI();
        historyScreen.classList.remove('hidden');
    });
    closeHistoryX.addEventListener('click', () => { SoundManager.playClick(); historyScreen.classList.add('hidden'); });
    closeHistoryBtn.addEventListener('click', () => { SoundManager.playClick(); historyScreen.classList.add('hidden'); });

    if (filterLevelSelect) filterLevelSelect.addEventListener('change', () => HistoryManager.renderUI());
    if (filterResultSelect) filterResultSelect.addEventListener('change', () => HistoryManager.renderUI());

    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', () => {
            SoundManager.playClick();
            if (confirm('⚠️ คุณต้องการล้างประวัติการเล่นทั้งหมดหรือไม่? (ข้อมูลนี้จะไม่กระทบเซฟเกมหลัก)')) {
                HistoryManager.clear();
                HistoryManager.renderUI();
            }
        });
    }

    levelSelectMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        renderLevelSelectGrid();
        startScreen.classList.remove('active');
        levelSelectScreen.classList.add('active');
    });

    closeLevelSelectX.addEventListener('click', () => {
        SoundManager.playClick();
        levelSelectScreen.classList.remove('active');
        startScreen.classList.add('active');
    });

    backToMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        levelSelectScreen.classList.remove('active');
        startScreen.classList.add('active');
    });

    profileMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        updateProfileModal();
        profileScreen.classList.remove('hidden');
    });

    closeProfileX.addEventListener('click', () => { SoundManager.playClick(); profileScreen.classList.add('hidden'); });
    closeProfileBtn.addEventListener('click', () => { SoundManager.playClick(); profileScreen.classList.add('hidden'); });

    hudQuestBtn.addEventListener('click', () => {
        SoundManager.playClick();
        QuestManager.renderUI();
        questScreen.classList.remove('hidden');
    });
    closeQuestX.addEventListener('click', () => { SoundManager.playClick(); questScreen.classList.add('hidden'); });
    closeQuestBtn.addEventListener('click', () => { SoundManager.playClick(); questScreen.classList.add('hidden'); });

    hudInvBtn.addEventListener('click', () => {
        SoundManager.playClick();
        InventoryManager.updateUI();
        inventoryScreen.classList.remove('hidden');
    });
    closeInventoryX.addEventListener('click', () => { SoundManager.playClick(); inventoryScreen.classList.add('hidden'); });
    closeInventoryBtn.addEventListener('click', () => { SoundManager.playClick(); inventoryScreen.classList.add('hidden'); });

    if (newGameBtn) {
        newGameBtn.addEventListener('click', () => {
            SoundManager.playClick();
            if (confirm('⚠️ เริ่มเกมใหม่ทั้งหมด? ข้อมูลทั้งหมดจะถูกรีเซ็ต')) {
                LevelManager.resetProgress();
                startScreen.classList.remove('active');
                gameContainer.classList.add('active');
                initGame();
            }
        });
    }

    if (pauseNewGameBtn) {
        pauseNewGameBtn.addEventListener('click', () => {
            SoundManager.playClick();
            if (confirm('⚠️ เริ่มเกมใหม่ทั้งหมด? ข้อมูลทั้งหมดจะถูกรีเซ็ต')) {
                pauseScreen.classList.add('hidden');
                LevelManager.resetProgress();
                initGame();
            }
        });
    }

    settingsMenuBtn.addEventListener('click', () => { SoundManager.playClick(); settingsModal.classList.remove('hidden'); });
    closeSettingsX.addEventListener('click', () => { SoundManager.playClick(); settingsModal.classList.add('hidden'); });
    closeSettingsBtn.addEventListener('click', () => { SoundManager.playClick(); settingsModal.classList.add('hidden'); });

    helpMenuBtn.addEventListener('click', () => { SoundManager.playClick(); helpModal.classList.remove('hidden'); });
    closeHelpX.addEventListener('click', () => { SoundManager.playClick(); helpModal.classList.add('hidden'); });
    closeHelpBtn.addEventListener('click', () => { SoundManager.playClick(); helpModal.classList.add('hidden'); });

    if (tutorialStartBtn) {
        tutorialStartBtn.addEventListener('click', () => {
            SoundManager.playClick();
            try { localStorage.setItem('it_quest_tutorial_seen', '1'); } catch (_) {}
            tutorialModal.classList.add('hidden');
            for (const key in keys) keys[key] = false;
            if (gameState === 'TUTORIAL') {
                gameState = 'PLAYING';
                if (animationFrameId) cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
                gameLoop();
            }
        });
    }

    exitMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        if (confirm('คุณต้องการออกจากเกมหรือไม่?')) {
            window.close();
            alert('เบราว์เซอร์ไม่อนุญาตให้ปิดแท็บอัตโนมัติ คุณสามารถปิดแท็บนี้ได้ทันที');
        }
    });

    speedSelect.addEventListener('change', (e) => {
        player.speed = (e.target.value === 'fast') ? 4.5 : 3.2;
    });

    mainMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        if (gameState === 'PLAYING') {
            HistoryManager.recordSession('Interrupted');
        }
        pauseScreen.classList.add('hidden');
        gameContainer.classList.remove('active');
        startScreen.classList.add('active');
        gameState = 'START';
        LevelManager.loadProgress();
    });

    victoryMenuBtn.addEventListener('click', () => {
        SoundManager.playClick();
        victoryScreen.classList.add('hidden');
        gameContainer.classList.remove('active');
        startScreen.classList.add('active');
        gameState = 'START';
        LevelManager.loadProgress();
    });

    resumeBtn.addEventListener('click', () => { SoundManager.playClick(); resumeGame(); });
    restartBtn.addEventListener('click', () => { 
        SoundManager.playClick(); 
        HistoryManager.recordSession('Interrupted');
        pauseScreen.classList.add('hidden'); 
        initGame(); 
    });

    nextLevelBtn.addEventListener('click', () => {
        SoundManager.playClick();
        victoryScreen.classList.add('hidden');
        if (LevelManager.currentLevel < LevelManager.maxLevel) {
            LevelManager.currentLevel++;
            initGame();
        } else {
            grandCelebrationScreen.classList.add('hidden');
            startScreen.classList.add('active');
        }
    });

    if (restartGrandBtn) {
        restartGrandBtn.addEventListener('click', () => {
            SoundManager.playClick();
            grandCelebrationScreen.classList.add('hidden');
            LevelManager.resetProgress();
            gameContainer.classList.remove('active');
            startScreen.classList.add('active');
            gameState = 'START';
            LevelManager.loadProgress();
        });
    }

    retryBtn.addEventListener('click', () => {
        SoundManager.playClick();
        gameoverScreen.classList.add('hidden');
        initGame();
    });

    closeModalX.addEventListener('click', () => { SoundManager.playClick(); closePuzzle(); });
    closeDialogX.addEventListener('click', () => { SoundManager.playClick(); closeNpcDialog(); });
    npcNextBtn.addEventListener('click', () => { SoundManager.playClick(); advanceNpcDialog(); });

    doorOpenActionBtn.addEventListener('click', () => {
        SoundManager.playClick();
        if (puzzleNextAction === 'retry') {
            renderPuzzleQuestion();
            return;
        }
        if (puzzleNextAction === 'bossVictory') {
            closePuzzle();
            triggerGrandCelebration();
            return;
        }
        if (puzzleNextAction === 'levelComplete') {
            closePuzzle();
            if (missionText) missionText.textContent = 'ประตูทางออกเปิดแล้ว! เดินไปยังประตูสีเขียวทางขวาเพื่อผ่านด่าน';
            return;
        }
        if (puzzleNextAction === 'stationSolved' || puzzleNextAction === 'stationSolvedBoss' || puzzleNextAction === 'levelCompleteBoss') {
            closePuzzle();
            if (puzzleNextAction === 'levelCompleteBoss' && missionText) {
                missionText.textContent = 'กู้คืน Core สำเร็จ! เดินไปยังประตูทางออกเพื่อจบเกม';
            } else if (missionText) {
                updateStationProgressText();
            }
            return;
        }
        closePuzzle();
    });

    // ==========================================
    // 12. Interaction Handlers
    // ==========================================
    function handleInteractionKey() {
        const pCx = player.x + player.width / 2;
        const pCy = player.y + player.height / 2;

        const npcs = NPCManager.npcsByLevel[LevelManager.currentLevel] || [];
        for (let npc of npcs) {
            const nCx = npc.x + npc.width / 2;
            const nCy = npc.y + npc.height / 2;
            if (Math.hypot(pCx - nCx, pCy - nCy) <= 55) {
                openNpcDialog(npc);
                return;
            }
        }

        const nearbyStation = getNearestQuestionStation(pCx, pCy);
        if (!nearbyStation) return;

        if (solvedStationIndexes.has(nearbyStation.index)) {
            if (missionText) missionText.textContent = `✅ ${nearbyStation.label} ตอบถูกแล้ว สำรวจจุดอื่นต่อได้เลย`;
            return;
        }

        // In the final level, the three stations must be activated in boss-phase order.
        if (LevelManager.currentLevel === 10 && nearbyStation.index !== BossManager.phase - 1) {
            if (missionText) missionText.textContent = `ต้องเปิด ${questionStations[BossManager.phase - 1]?.label || 'สถานีถัดไป'} ก่อน`;
            return;
        }

        if (puzzleSolved) {
            if (missionText) missionText.textContent = 'ตอบคำถามครบแล้ว เดินไปยังประตูทางออก';
            return;
        }
        openPuzzle(nearbyStation.index);
    }

    function getNearestQuestionStation(playerCenterX, playerCenterY) {
        let nearest = null;
        let nearestDistance = Infinity;
        for (const station of questionStations) {
            const cx = station.x + station.width / 2;
            const cy = station.y + station.height / 2;
            const distance = Math.hypot(playerCenterX - cx, playerCenterY - cy);
            if (distance <= station.interactRange + 22 && distance < nearestDistance) {
                nearest = station;
                nearestDistance = distance;
            }
        }
        return nearest;
    }

    function updateStationProgressText() {
        updateMissionTracker();
        if (!missionText) return;
        const done = solvedStationIndexes.size;
        if (LevelManager.currentLevel === 10) {
            missionText.textContent = done >= 3
                ? 'กู้คืน Core สำเร็จ! เดินไปยังประตูทางออกเพื่อจบเกม'
                : `เอาชนะ Corrupted Core: เปิดจุดคำถาม ${done}/3 แล้ว`;
        } else {
            missionText.textContent = done >= 3
                ? 'ตอบครบทั้ง 3 จุดแล้ว! ประตูทางออกเปิดแล้ว'
                : `${LevelManager.levelsData[LevelManager.currentLevel].mission} — จุดคำถาม ${done}/3`;
        }
    }

    function openNpcDialog(npc) {
        npcDialogActive = true;
        gameState = 'DIALOG';
        NPCManager.activeNpc = npc;
        NPCManager.dialogIndex = 0;

        npcNameTitle.textContent = npc.name;
        npcDialogText.textContent = npc.dialogs[0];
        npcDialogModal.classList.remove('hidden');

        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    function advanceNpcDialog() {
        const npc = NPCManager.activeNpc;
        if (!npc) return;

        NPCManager.dialogIndex++;
        if (NPCManager.dialogIndex < npc.dialogs.length) {
            npcDialogText.textContent = npc.dialogs[NPCManager.dialogIndex];
        } else {
            if (npc.onFinishDialog && !NPCManager.talkedNpcIds.includes(npc.id)) {
                NPCManager.talkedNpcIds.push(npc.id);
                NPCManager.save();
                npc.onFinishDialog();
            }
            closeNpcDialog();
        }
    }

    function closeNpcDialog() {
        npcDialogActive = false;
        NPCManager.activeNpc = null;
        npcDialogModal.classList.add('hidden');
        gameState = 'PLAYING';
        for (let k in keys) keys[k] = false;
        gameLoop();
    }

    function initGame() {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }

        player.x = 120;
        player.y = 120;
        player.direction = 'down';
        hp = 4;
        particles = [];
        updateHUD();

        puzzleSolved = false;
        puzzleActive = false;
        npcDialogActive = false;
        currentQuestionIndex = 0;
        solvedStationIndexes = new Set();
        puzzleNextAction = 'retry';
        questionAnswered = false;
        door.isOpen = false;
        BossManager.reset();
        EnemyManager.reset();

        pauseScreen.classList.add('hidden');
        puzzleModal.classList.add('hidden');
        npcDialogModal.classList.add('hidden');
        if (tutorialModal) tutorialModal.classList.add('hidden');
        victoryScreen.classList.add('hidden');
        grandCelebrationScreen.classList.add('hidden');
        gameoverScreen.classList.add('hidden');
        puzzleFeedbackBox.classList.add('hidden');

        const currentData = LevelManager.levelsData[LevelManager.currentLevel];
        if (levelTitleHud) levelTitleHud.textContent = currentData.title;
        if (missionText) missionText.textContent = `${currentData.mission} — จุดคำถาม 0/3`;
        updateMissionTracker();
        interactPrompt.classList.add('hidden');

        if (LevelManager.currentLevel === 10) {
            BossManager.start();
        } else if (bossHud) {
            bossHud.classList.add('hidden');
        }

        for (let k in keys) keys[k] = false;

        HistoryManager.startSession(LevelManager.currentLevel);

        gameState = 'PLAYING';
        if (tutorialModal && !localStorage.getItem('it_quest_tutorial_seen')) {
            // Draw the game once behind the tutorial; the animation loop starts after confirmation.
            gameState = 'TUTORIAL';
            draw();
            tutorialModal.classList.remove('hidden');
        } else {
            gameLoop();
        }
    }

    function updateHUD() {
        if (scoreValElem) scoreValElem.textContent = score;
        if (xpValElem) xpValElem.textContent = xp;
        if (coinValElem) coinValElem.textContent = coins;
        if (hpHeartsContainer) {
            const hearts = hpHeartsContainer.querySelectorAll('.heart');
            hearts.forEach((h, idx) => {
                if (idx < hp) {
                    h.classList.add('active');
                    h.textContent = '❤️';
                } else {
                    h.classList.remove('active');
                    h.textContent = '🖤';
                }
            });
        }
    }

    function pauseGame() {
        if (gameState !== 'PLAYING') return;
        gameState = 'PAUSED';
        pauseScreen.classList.remove('hidden');
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    function resumeGame() {
        if (gameState !== 'PAUSED') return;
        pauseScreen.classList.add('hidden');
        gameState = 'PLAYING';
        gameLoop();
    }

    function getActiveQuestion() {
        if (LevelManager.currentLevel === 10) return BossManager.questions[currentQuestionIndex + 1];
        const level = LevelManager.levelsData[LevelManager.currentLevel];
        return (level.questions || [level])[currentQuestionIndex];
    }

    function renderPuzzleQuestion() {
        const qData = getActiveQuestion();
        if (!qData) {
            console.error('Question data missing for level', LevelManager.currentLevel, currentQuestionIndex);
            return;
        }
        questionAnswered = false;
        puzzleNextAction = 'retry';
        puzzleFeedbackBox.classList.add('hidden');
        puzzleOptionsContainer.innerHTML = '';
        if (LevelManager.currentLevel === 10) {
            puzzleHeaderTitle.textContent = `🔴 ${qData.title} — ${questionStations[currentQuestionIndex].label}`;
        } else {
            puzzleHeaderTitle.textContent = `🖥️ ${LevelManager.levelsData[LevelManager.currentLevel].title} — ${questionStations[currentQuestionIndex].label} (${currentQuestionIndex + 1}/3)`;
        }
        puzzleQuestionElem.textContent = qData.question;
        qData.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn cyber-option';
            btn.setAttribute('data-answer', opt.value);
            btn.innerHTML = `<span class="opt-text"></span>`;
            btn.querySelector('.opt-text').textContent = opt.label;
            btn.addEventListener('click', () => {
                if (questionAnswered || gameState !== 'PUZZLE') return;
                handlePuzzleAnswer(opt.value);
            });
            puzzleOptionsContainer.appendChild(btn);
        });
    }

    function openPuzzle(stationIndex) {
        if (puzzleActive || puzzleSolved || solvedStationIndexes.has(stationIndex)) return;
        if (LevelManager.currentLevel === 10 && stationIndex !== BossManager.phase - 1) return;
        currentQuestionIndex = stationIndex;
        puzzleActive = true;
        gameState = 'PUZZLE';
        puzzleModal.classList.remove('hidden');
        renderPuzzleQuestion();
        SoundManager.playClick();
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    function closePuzzle() {
        // Each station owns exactly one question; closing it never advances another station.
        // Also refresh progress when the player closes the modal with the X button.
        if (['stationSolved', 'stationSolvedBoss', 'levelComplete', 'levelCompleteBoss'].includes(puzzleNextAction)) {
            updateStationProgressText();
        }
        puzzleActive = false;
        puzzleModal.classList.add('hidden');
        for (let k in keys) keys[k] = false;
        if (gameState === 'PUZZLE') gameState = 'PLAYING';
        if (gameState === 'PLAYING') {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
            gameLoop();
        }
    }

    function handlePuzzleAnswer(ans) {
        if (questionAnswered) return;
        questionAnswered = true;
        const qData = getActiveQuestion();
        puzzleFeedbackBox.classList.remove('hidden');
        puzzleOptionsContainer.querySelectorAll('button').forEach(button => { button.disabled = true; });

        if (ans === qData.answer) {
            SoundManager.playCorrect();
            totalCorrectAnswers++;
            HistoryManager.currentSession.correctCount++;
            saveGameData();
            AchievementManager.checkProgress();

            solvedStationIndexes.add(currentQuestionIndex);
            updateMissionTracker();
            const station = questionStations[currentQuestionIndex];
            const stationX = station.x + station.width / 2;
            const stationY = station.y + station.height / 2;

            if (LevelManager.currentLevel === 10) {
                BossManager.currentHp = Math.max(0, BossManager.currentHp - 1);
                BossManager.updateHud();
                spawnParticles(stationX, stationY, '#ef4444');
                if (BossManager.currentHp <= 0) {
                    puzzleSolved = true;
                    door.isOpen = true;
                    if (!completedLevels.includes(10)) {
                        const gained = { score: 200, xp: 500, coins: 100 };
                        score += gained.score; xp += gained.xp; coins += gained.coins;
                        completedLevels.push(10); levelBestScores[10] = gained.score;
                        HistoryManager.currentSession.scoreGained += gained.score;
                        HistoryManager.currentSession.xpGained += gained.xp;
                        HistoryManager.currentSession.coinsGained += gained.coins;
                        QuestManager.completeQuest('data_recovery');
                    }
                    saveGameData(); updateHUD();
                    feedbackTitle.textContent = '🎉 กำจัด Core สำเร็จ! บอสพ่ายแพ้!';
                    feedbackTitle.style.color = '#34d399';
                    feedbackText.textContent = qData.feedback + ' ระบบหลักทั้งหมดถูกกู้คืนแล้ว! เดินไปยังประตูทางออก';
                    doorOpenActionBtn.textContent = 'กลับไปยังสนามรบ';
                    puzzleNextAction = 'levelCompleteBoss';
                    spawnParticles(door.x + door.width / 2, door.y + door.height / 2, '#34d399');
                } else {
                    BossManager.phase++;
                    feedbackTitle.textContent = `ถูกต้อง! เปิดจุด ${currentQuestionIndex + 1}/3 สำเร็จ บอสเหลือ ${BossManager.currentHp} HP`;
                    feedbackTitle.style.color = '#34d399';
                    feedbackText.textContent = qData.feedback + ` ไปยัง ${questionStations[BossManager.phase - 1].label} ในพื้นที่ถัดไป`;
                    doorOpenActionBtn.textContent = 'กลับไปสำรวจ';
                    puzzleNextAction = 'stationSolvedBoss';
                }
            } else {
                if (solvedStationIndexes.size >= 3) {
                    puzzleSolved = true;
                    door.isOpen = true;
                    if (HistoryManager.currentSession.incorrectCount === 0) AchievementManager.checkProgress('perfect_level');
                    const levelScoreGain = 50;
                    if (!completedLevels.includes(LevelManager.currentLevel)) {
                        score += levelScoreGain; xp += 100; coins += 25;
                        completedLevels.push(LevelManager.currentLevel);
                        levelBestScores[LevelManager.currentLevel] = levelScoreGain;
                        HistoryManager.currentSession.scoreGained += levelScoreGain;
                        HistoryManager.currentSession.xpGained += 100;
                        HistoryManager.currentSession.coinsGained += 25;
                    }
                    if (!levelBestScores[LevelManager.currentLevel] || levelScoreGain > levelBestScores[LevelManager.currentLevel]) levelBestScores[LevelManager.currentLevel] = levelScoreGain;
                    saveGameData(); updateHUD(); SoundManager.playDoor();
                    feedbackTitle.textContent = '🎉 ตอบครบทั้ง 3 จุดแล้ว! ประตูทางออกเปิดแล้ว';
                    feedbackTitle.style.color = '#34d399';
                    feedbackText.textContent = qData.feedback + ' เดินไปยังประตูสีเขียวเพื่อผ่านด่าน';
                    doorOpenActionBtn.textContent = '🚪 กลับไปเล่นต่อ';
                    puzzleNextAction = 'levelComplete';
                    spawnParticles(door.x + door.width / 2, door.y + door.height / 2, '#34d399');
                } else {
                    feedbackTitle.textContent = `✅ ตอบ ${station.label} ถูกต้องแล้ว (${solvedStationIndexes.size}/3 จุด)`;
                    feedbackTitle.style.color = '#34d399';
                    feedbackText.textContent = qData.feedback + ' กลับไปสำรวจฉากและค้นหาจุดตอบคำถามที่ยังเหลือ';
                    doorOpenActionBtn.textContent = 'กลับไปสำรวจ';
                    puzzleNextAction = 'stationSolved';
                    spawnParticles(stationX, stationY, '#34d399');
                }
            }
        } else {
            hp = Math.max(0, hp - 1);
            HistoryManager.currentSession.incorrectCount++;
            updateHUD(); SoundManager.playWrong();
            feedbackTitle.textContent = `คำตอบยังไม่ถูกต้อง (พลังชีวิต -1 เหลือ ${hp})`;
            feedbackTitle.style.color = '#ef4444';
            feedbackText.textContent = qData.feedback;
            doorOpenActionBtn.textContent = 'ลองตอบอีกครั้ง';
            puzzleNextAction = 'retry';
            if (hp <= 0) {
                closePuzzle();
                triggerGameOver();
                return;
            }
        }
        updateMissionTracker();
        updateHUD();
    }

    function triggerGameOver() {
        gameState = 'GAMEOVER';
        HistoryManager.recordSession('Defeat');
        gameoverScreen.classList.remove('hidden');
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    function triggerGrandCelebration() {
        gameState = 'VICTORY';
        LevelManager.saveProgress();
        HistoryManager.recordSession('Victory');
        AchievementManager.checkProgress();
        SoundManager.playVictory();
        if (finalTotalScore) finalTotalScore.textContent = score;
        grandCelebrationScreen.classList.remove('hidden');
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    function spawnParticles(x, y, color) {
        if (particleToggle && !particleToggle.checked) return;
        for (let i = 0; i < 25; i++) {
            particles.push({
                x: x, y: y,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                radius: Math.random() * 3 + 2,
                color: color, alpha: 1,
                decay: Math.random() * 0.02 + 0.015
            });
        }
    }

    function updateParticles() {
        if (particleToggle && !particleToggle.checked) return;
        for (let i = particles.length - 1; i >= 0; i--) {
            let p = particles[i];
            p.x += p.vx; p.y += p.vy;
            p.alpha -= p.decay;
            if (p.alpha <= 0) particles.splice(i, 1);
        }
    }

    function drawParticles() {
        if (particleToggle && !particleToggle.checked) return;
        ctx.save();
        for (let p of particles) {
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    function attackPlayer() {
        const now = performance.now();
        if (now < attackCooldownUntil) return;
        attackCooldownUntil = now + 360;
        attackAnimationUntil = now + 170;
        const facing = {
            up: { x: 0, y: -1 }, down: { x: 0, y: 1 },
            left: { x: -1, y: 0 }, right: { x: 1, y: 0 }
        }[player.direction] || { x: 0, y: 1 };
        const pcx = player.x + player.width / 2;
        const pcy = player.y + player.height / 2;
        let hitCount = 0;
        for (const enemy of EnemyManager.enemies) {
            if (!enemy.alive) continue;
            const ex = enemy.x + enemy.width / 2 - pcx;
            const ey = enemy.y + enemy.height / 2 - pcy;
            const distance = Math.hypot(ex, ey);
            const forward = ex * facing.x + ey * facing.y;
            const side = Math.abs(ex * facing.y - ey * facing.x);
            if (distance <= 70 && forward >= -6 && side <= 34) {
                enemy.hp -= 1;
                enemy.lastDamagedAt = now;
                hitCount++;
                const tint = (enemyPalette[enemy.type] || {}).light || '#67e8f9';
                spawnParticles(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, tint);
                if (enemy.hp <= 0) {
                    enemy.alive = false;
                    score += 15; xp += 20; coins += 3;
                    if (HistoryManager.currentSession) {
                        HistoryManager.currentSession.scoreGained = (HistoryManager.currentSession.scoreGained || 0) + 15;
                        HistoryManager.currentSession.xpGained = (HistoryManager.currentSession.xpGained || 0) + 20;
                        HistoryManager.currentSession.coinsGained = (HistoryManager.currentSession.coinsGained || 0) + 3;
                    }
                    spawnParticles(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#fbbf24');
                    if (missionText) missionText.textContent = `✅ กำจัด ${enemy.name} สำเร็จ! เหลือศัตรู ${EnemyManager.aliveCount()} ตัว`;
                    AchievementManager.checkProgress();
                } else if (missionText) {
                    missionText.textContent = `⚔️ โจมตี ${enemy.name}! เหลือ HP ${enemy.hp}/${enemy.maxHp}`;
                }
                updateMissionTracker();
            }
        }
        if (hitCount === 0 && missionText) missionText.textContent = '⚔️ โจมตีไม่โดน ลองหันหน้าเข้าหาศัตรูแล้วกด Space อีกครั้ง';
        if (hitCount > 0) { updateHUD(); saveGameData(); }
    }

    function checkCollision(nx, ny) {
        const nr = { x: nx, y: ny, width: player.width, height: player.height };
        for (let w of walls) {
            if (nr.x < w.x + w.width && nr.x + nr.width > w.x && nr.y < w.y + w.height && nr.y + nr.height > w.y) return true;
        }
        for (let f of furniture) {
            if (nr.x < f.x + f.width && nr.x + nr.width > f.x && nr.y < f.y + f.height && nr.y + nr.height > f.y) return true;
        }
        for (const station of questionStations) {
            if (nr.x < station.x + station.width && nr.x + nr.width > station.x && nr.y < station.y + station.height && nr.y + nr.height > station.y) return true;
        }
        return false;
    }

    function update() {
        if (gameState !== 'PLAYING') return;

        let dx = 0, dy = 0;
        if (keys['w'] || keys['arrowup'] || keys['W']) { dy -= player.speed; player.direction = 'up'; }
        if (keys['s'] || keys['arrowdown'] || keys['S']) { dy += player.speed; player.direction = 'down'; }
        if (keys['a'] || keys['arrowleft'] || keys['A']) { dx -= player.speed; player.direction = 'left'; }
        if (keys['d'] || keys['arrowright'] || keys['D']) { dx += player.speed; player.direction = 'right'; }

        if (dx !== 0 && dy !== 0) { dx *= 0.7071; dy *= 0.7071; }

        player.isMoving = (dx !== 0 || dy !== 0);
        if (player.isMoving) {
            player.animTimer++;
            if (player.animTimer > 7) {
                player.walkFrame = (player.walkFrame + 1) % 4;
                player.animTimer = 0;
            }
        }

        if (dx !== 0 && !checkCollision(player.x + dx, player.y)) player.x += dx;
        if (dy !== 0 && !checkCollision(player.x, player.y + dy)) player.y += dy;

        // Tiny pixel dust trails make movement feel responsive without spawning heavy effects.
        effectTick++;
        if (player.isMoving && effectTick % 8 === 0 && (!particleToggle || particleToggle.checked)) {
            const stepTheme = levelThemes[LevelManager.currentLevel] || levelThemes[1];
            particles.push({
                x: player.x + player.width / 2 + (Math.random() - 0.5) * 8,
                y: player.y + player.height - 2,
                vx: (Math.random() - 0.5) * 0.7,
                vy: -0.25 - Math.random() * 0.5,
                radius: 1.5,
                color: stepTheme.glow,
                alpha: 0.55,
                decay: 0.06,
                pixel: true
            });
        }

        updateParticles();
        const frameNow = performance.now();
        EnemyManager.update(frameNow);

        // Touching an active enemy costs one heart, with brief invulnerability to avoid rapid damage.
        if (frameNow >= playerInvulnerableUntil) {
            const pcx = player.x + player.width / 2;
            const pcy = player.y + player.height / 2;
            for (const enemy of EnemyManager.enemies) {
                if (!enemy.alive) continue;
                const ecx = enemy.x + enemy.width / 2;
                const ecy = enemy.y + enemy.height / 2;
                const distance = Math.hypot(pcx - ecx, pcy - ecy);
                if (distance < 24 && frameNow - lastEnemyCollisionDamageAt > 500) {
                    hp = Math.max(0, hp - 1);
                    lastEnemyCollisionDamageAt = frameNow;
                    playerInvulnerableUntil = frameNow + 1050;
                    const knockX = (pcx - ecx) / Math.max(1, distance) * 14;
                    const knockY = (pcy - ecy) / Math.max(1, distance) * 14;
                    if (!checkCollision(player.x + knockX, player.y)) player.x += knockX;
                    if (!checkCollision(player.x, player.y + knockY)) player.y += knockY;
                    spawnParticles(pcx, pcy, '#fb7185');
                    updateHUD();
                    if (missionText) missionText.textContent = `⚠️ ชน ${enemy.name}! เสียพลังชีวิต 1 หน่วย กด Space เพื่อกำจัดศัตรู`;
                    if (hp <= 0) { triggerGameOver(); return; }
                    break;
                }
            }
        }

        const currentItems = CollectiblesManager.getCurrentItems();
        for (let item of currentItems) {
            if (player.x < item.x + item.width && player.x + player.width > item.x &&
                player.y < item.y + item.height && player.y + player.height > item.y) {
                
                InventoryManager.collectedIds.push(item.id);
                let itemLabel = 'ไอเทม';
                if (item.type === 'chip') { InventoryManager.dataChips++; itemLabel = 'Data Chip 💾'; }
                if (item.type === 'crystal') { InventoryManager.energyCrystals++; itemLabel = 'Energy Crystal 💎'; }
                if (item.type === 'keycard') { InventoryManager.keycards++; itemLabel = 'Keycard 🔑'; }

                InventoryManager.save();
                InventoryManager.updateUI();
                SoundManager.playItem();
                spawnParticles(item.x + item.width/2, item.y + item.height/2, '#00f0ff');
                if (missionText) missionText.textContent = `เก็บ ${itemLabel} เข้ากระเป๋าแล้ว! (กด I เพื่อดู)`;
                
                QuestManager.checkAutoProgress();
                AchievementManager.checkProgress();
            }
        }

        const pCx = player.x + player.width / 2;
        const pCy = player.y + player.height / 2;
        let showPrompt = false;
        let promptTextStr = "กด E เพื่อโต้ตอบ";

        const npcs = NPCManager.npcsByLevel[LevelManager.currentLevel] || [];
        for (let npc of npcs) {
            const nCx = npc.x + npc.width / 2;
            const nCy = npc.y + npc.height / 2;
            if (Math.hypot(pCx - nCx, pCy - nCy) <= 55) {
                showPrompt = true;
                promptTextStr = `กด E พูดคุยกับ ${npc.type}`;
                break;
            }
        }

        if (!showPrompt && !puzzleSolved) {
            const station = getNearestQuestionStation(pCx, pCy);
            if (station) {
                if (solvedStationIndexes.has(station.index)) {
                    showPrompt = true;
                    promptTextStr = `✅ ${station.label} ตอบแล้ว`;
                } else if (LevelManager.currentLevel === 10 && station.index !== BossManager.phase - 1) {
                    showPrompt = true;
                    promptTextStr = `🔒 เปิด ${questionStations[BossManager.phase - 1]?.label || 'จุดถัดไป'} ก่อน`;
                } else {
                    showPrompt = true;
                    promptTextStr = `กด E ตอบคำถามที่ ${station.index + 1}/3 (${station.label})`;
                }
            }
        }

        if (!showPrompt) {
            const nearbyEnemy = EnemyManager.nearest(pCx, pCy, 95);
            if (nearbyEnemy) {
                showPrompt = true;
                promptTextStr = `กด SPACE โจมตี ${nearbyEnemy.name} (HP ${nearbyEnemy.hp}/${nearbyEnemy.maxHp})`;
            }
        }

        if (showPrompt) {
            interactPrompt.classList.remove('hidden');
            if (promptText) promptText.textContent = promptTextStr;
            if (interactKeyBadge) interactKeyBadge.textContent = promptTextStr.includes('SPACE') ? 'SPACE' : 'E';
        } else {
            interactPrompt.classList.add('hidden');
            if (interactKeyBadge) interactKeyBadge.textContent = 'E';
        }

        if (door.isOpen) {
            if (player.x < door.x + door.width && player.x + player.width > door.x && player.y < door.y + door.height && player.y + player.height > door.y) {
                const remainingEnemies = EnemyManager.aliveCount();
                if (remainingEnemies > 0) {
                    if (frameNow - exitEnemyNoticeAt > 900) {
                        exitEnemyNoticeAt = frameNow;
                        if (missionText) missionText.textContent = `ประตูเปิดแล้ว แต่ยังมีศัตรู ${remainingEnemies} ตัว! กำจัดด้วย Space ก่อนออก`;
                    }
                } else if (LevelManager.currentLevel === 10) {
                    triggerGrandCelebration();
                } else {
                    triggerVictory();
                }
            }
        }
    }

    function triggerVictory() {
        gameState = 'VICTORY';
        LevelManager.saveProgress();
        HistoryManager.recordSession('Victory');
        AchievementManager.checkProgress();
        SoundManager.playVictory();

        if (victoryTitleText) victoryTitleText.textContent = `ผ่านด่านที่ ${LevelManager.currentLevel} สำเร็จ!`;
        if (victorySubDesc) victorySubDesc.textContent = `✅ ผ่านภารกิจ: ${LevelManager.levelsData[LevelManager.currentLevel].title}`;
        if (playerRankText) playerRankText.textContent = LevelManager.getRankTitle(LevelManager.unlockedLevel);
        
        if (summaryScoreVal) summaryScoreVal.textContent = "50";
        if (summaryXpVal) summaryXpVal.textContent = "100";
        if (summaryCoinVal) summaryCoinVal.textContent = "25";

        if (nextLevelBtn) nextLevelBtn.textContent = `ด่านต่อไป (ด่านที่ ${LevelManager.currentLevel + 1})`;

        victoryScreen.classList.remove('hidden');
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    function drawNpcPixelArt(npc, now, theme) {
        const x = npc.x, y = npc.y + Math.sin(now / 280 + npc.x) * 1.1;
        const role = npc.appearance || 'guide';
        const accent = npc.accent || theme.glow;
        const skin = '#f1c7a5';
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = 'rgba(0,0,0,.38)'; ctx.fillRect(x + 5, y + 32, 23, 4);
        // legs and boots
        ctx.fillStyle = '#172033'; ctx.fillRect(x + 8, y + 25, 6, 7); ctx.fillRect(x + 19, y + 25, 6, 7);
        ctx.fillStyle = accent; ctx.fillRect(x + 7, y + 31, 8, 3); ctx.fillRect(x + 18, y + 31, 8, 3);
        // arms, backpack and body silhouette
        ctx.fillStyle = '#172033'; ctx.fillRect(x + 3, y + 14, 5, 12); ctx.fillRect(x + 25, y + 14, 5, 12);
        ctx.fillStyle = role === 'mentor' ? '#e2e8f0' : (role === 'security' || role === 'operator' ? '#26364f' : '#19324a');
        ctx.fillRect(x + 7, y + 13, 18, 14);
        ctx.fillStyle = accent; ctx.fillRect(x + 9, y + 15, 14, 3); ctx.fillRect(x + 12, y + 20, 8, 4);
        ctx.fillStyle = '#0b1220'; ctx.fillRect(x + 13, y + 18, 6, 2);
        // head styles differ by profession
        if (role === 'robot') {
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 8, y + 3, 17, 12);
            ctx.fillStyle = '#0f172a'; ctx.fillRect(x + 10, y + 6, 13, 5);
            ctx.fillStyle = accent; ctx.fillRect(x + 11, y + 7, 4, 2); ctx.fillRect(x + 18, y + 7, 4, 2);
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(x + 15, y, 3, 4); ctx.fillRect(x + 13, y - 2, 7, 2);
        } else {
            ctx.fillStyle = skin; ctx.fillRect(x + 10, y + 4, 12, 11);
            ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 12, y + 8, 2, 2); ctx.fillRect(x + 18, y + 8, 2, 2);
            if (role === 'engineer') {
                ctx.fillStyle = '#f59e0b'; ctx.fillRect(x + 8, y + 2, 16, 4); ctx.fillRect(x + 10, y, 12, 3);
                ctx.fillStyle = '#fff7ed'; ctx.fillRect(x + 12, y + 3, 10, 2);
                ctx.fillStyle = '#fbbf24'; ctx.fillRect(x + 25, y + 19, 4, 7); // tool
            } else if (role === 'hacker' || role === 'coder') {
                ctx.fillStyle = role === 'hacker' ? '#4c1d95' : '#064e3b';
                ctx.fillRect(x + 7, y + 2, 18, 6); ctx.fillRect(x + 8, y + 5, 4, 7); ctx.fillRect(x + 20, y + 5, 4, 7);
                ctx.fillStyle = accent; ctx.fillRect(x + 11, y + 7, 12, 2);
                if (role === 'coder') { ctx.fillStyle = '#34d399'; ctx.fillRect(x + 7, y + 10, 3, 5); ctx.fillRect(x + 22, y + 10, 3, 5); }
            } else if (role === 'network') {
                ctx.fillStyle = '#0e7490'; ctx.fillRect(x + 8, y + 2, 16, 4); ctx.fillRect(x + 10, y, 12, 3);
                ctx.fillStyle = accent; ctx.fillRect(x + 15, y - 4, 2, 5); ctx.fillRect(x + 12, y - 5, 8, 2);
                ctx.fillStyle = '#111827'; ctx.fillRect(x + 8, y + 7, 3, 6); ctx.fillRect(x + 21, y + 7, 3, 6);
            } else if (role === 'security') {
                ctx.fillStyle = '#334155'; ctx.fillRect(x + 7, y + 1, 18, 8); ctx.fillRect(x + 9, y + 6, 14, 4);
                ctx.fillStyle = accent; ctx.fillRect(x + 10, y + 7, 12, 2);
            } else if (role === 'operator') {
                ctx.fillStyle = '#1e40af'; ctx.fillRect(x + 8, y + 2, 16, 5);
                ctx.fillStyle = '#93c5fd'; ctx.fillRect(x + 7, y + 7, 3, 5); ctx.fillRect(x + 22, y + 7, 3, 5);
                ctx.fillStyle = accent; ctx.fillRect(x + 23, y + 10, 3, 4);
            } else if (role === 'archivist') {
                ctx.fillStyle = '#312e81'; ctx.fillRect(x + 8, y + 2, 16, 4);
                ctx.strokeStyle = accent; ctx.lineWidth = 1.5; ctx.strokeRect(x + 10, y + 8, 5, 4); ctx.strokeRect(x + 17, y + 8, 5, 4);
                ctx.fillRect(x + 15, y + 9, 2, 1);
            } else if (role === 'recovery') {
                ctx.fillStyle = '#134e4a'; ctx.fillRect(x + 7, y + 1, 18, 8); ctx.fillRect(x + 9, y + 6, 14, 7);
                ctx.fillStyle = '#0f172a'; ctx.fillRect(x + 10, y + 8, 12, 4);
                ctx.fillStyle = accent; ctx.fillRect(x + 12, y + 9, 3, 2); ctx.fillRect(x + 17, y + 9, 3, 2);
            } else if (role === 'mentor') {
                ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x + 8, y + 2, 16, 4); ctx.fillRect(x + 10, y, 12, 3);
                ctx.fillStyle = '#64748b'; ctx.fillRect(x + 10, y + 7, 12, 2);
                ctx.fillStyle = accent; ctx.fillRect(x + 14, y + 17, 4, 5);
            } else {
                ctx.fillStyle = accent; ctx.fillRect(x + 8, y + 2, 16, 4);
            }
        }
        // wearable device makes each NPC read as part of the sci-fi world
        ctx.fillStyle = '#020617'; ctx.fillRect(x + 22, y + 16, 5, 6);
        ctx.fillStyle = accent; ctx.fillRect(x + 23, y + 17, 3, 2);
        ctx.restore();
    }

    function drawEnemyPixelArt(enemy, now, theme) {
        const palette = enemyPalette[enemy.type] || { body: '#7f1d1d', light: theme.glow, eye: '#fef08a' };
        const x = Math.round(enemy.x), y = Math.round(enemy.y + Math.sin(now / 130 + enemy.phase) * 1.4);
        const damaged = now - enemy.lastDamagedAt < 120;
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.globalAlpha = damaged ? 0.65 + 0.35 * Math.sin(now / 20) : 1;
        ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(x + 3, y + 26, 25, 4);
        ctx.shadowBlur = 8; ctx.shadowColor = palette.light;
        // Each family uses a distinct silhouette and pixel accessories.
        if (['virus','bitbug','bug','codebug'].includes(enemy.type)) {
            ctx.fillStyle = palette.body;
            ctx.fillRect(x + 7, y + 5, 16, 18); ctx.fillRect(x + 3, y + 9, 5, 10); ctx.fillRect(x + 22, y + 9, 5, 10);
            ctx.fillRect(x + 8, y + 1, 4, 5); ctx.fillRect(x + 18, y + 1, 4, 5);
            ctx.fillRect(x + 2, y + 4, 4, 4); ctx.fillRect(x + 24, y + 4, 4, 4);
            ctx.fillStyle = palette.light; ctx.fillRect(x + 9, y + 9, 4, 4); ctx.fillRect(x + 18, y + 9, 4, 4);
            ctx.fillStyle = palette.eye; ctx.fillRect(x + 10, y + 10, 2, 2); ctx.fillRect(x + 19, y + 10, 2, 2);
            ctx.fillStyle = '#0f172a'; ctx.fillRect(x + 12, y + 17, 7, 3);
            ctx.fillStyle = palette.light; ctx.fillRect(x + 6, y + 22, 4, 5); ctx.fillRect(x + 20, y + 22, 4, 5);
        } else if (['drone','sparkbot','routerbot','kernelbot','dbsentinel','coredrone'].includes(enemy.type)) {
            ctx.fillStyle = '#0b1220'; ctx.fillRect(x + 4, y + 5, 22, 17);
            ctx.fillStyle = palette.body; ctx.fillRect(x + 6, y + 3, 18, 17); ctx.fillRect(x + 1, y + 9, 5, 5); ctx.fillRect(x + 24, y + 9, 5, 5);
            ctx.fillStyle = palette.light; ctx.fillRect(x + 9, y + 6, 12, 3); ctx.fillRect(x + 9, y + 17, 12, 2);
            ctx.fillStyle = palette.eye; ctx.fillRect(x + 9, y + 10, 4, 4); ctx.fillRect(x + 17, y + 10, 4, 4);
            ctx.fillStyle = '#111827'; ctx.fillRect(x + 7, y + 22, 5, 4); ctx.fillRect(x + 19, y + 22, 5, 4);
            ctx.fillStyle = palette.light; ctx.fillRect(x + 12, y, 6, 2);
        } else if (['binary','processghost','restorewraith','corruptfile'].includes(enemy.type)) {
            ctx.fillStyle = palette.body; ctx.fillRect(x + 6, y + 4, 18, 19); ctx.fillRect(x + 3, y + 8, 5, 12); ctx.fillRect(x + 22, y + 8, 5, 12);
            ctx.fillStyle = palette.light; ctx.fillRect(x + 8, y + 2, 14, 4); ctx.fillRect(x + 7, y + 19, 4, 5); ctx.fillRect(x + 13, y + 22, 4, 4); ctx.fillRect(x + 20, y + 19, 4, 5);
            ctx.fillStyle = palette.eye; ctx.fillRect(x + 9, y + 9, 4, 3); ctx.fillRect(x + 18, y + 9, 4, 3);
            ctx.fillStyle = '#020617'; ctx.fillRect(x + 12, y + 16, 7, 2);
            if (enemy.type === 'binary') { ctx.fillStyle = '#ede9fe'; ctx.font = '7px monospace'; ctx.fillText('01', x + 9, y + 28); }
        } else if (['packet','sqlmimic'].includes(enemy.type)) {
            ctx.fillStyle = palette.body; ctx.fillRect(x + 5, y + 4, 20, 20);
            ctx.fillStyle = palette.light; ctx.fillRect(x + 7, y + 7, 16, 3); ctx.fillRect(x + 7, y + 13, 16, 2); ctx.fillRect(x + 7, y + 18, 16, 3);
            ctx.fillStyle = palette.eye; ctx.fillRect(x + 9, y + 9, 3, 3); ctx.fillRect(x + 18, y + 9, 3, 3);
            ctx.fillStyle = '#0f172a'; ctx.fillRect(x + 3, y + 2, 5, 3); ctx.fillRect(x + 22, y + 2, 5, 3);
        } else {
            // Hooded malware variants: phisher, trojan, loop bot.
            ctx.fillStyle = palette.body; ctx.fillRect(x + 5, y + 4, 20, 21); ctx.fillRect(x + 2, y + 10, 5, 10); ctx.fillRect(x + 23, y + 10, 5, 10);
            ctx.fillStyle = palette.light; ctx.fillRect(x + 7, y + 1, 16, 6); ctx.fillRect(x + 9, y + 7, 12, 4);
            ctx.fillStyle = palette.eye; ctx.fillRect(x + 9, y + 11, 4, 4); ctx.fillRect(x + 18, y + 11, 4, 4);
            ctx.fillStyle = '#090d18'; ctx.fillRect(x + 12, y + 18, 7, 3);
            if (enemy.type === 'phisher') { ctx.fillStyle = '#fce7f3'; ctx.fillRect(x + 12, y + 18, 8, 2); }
            if (enemy.type === 'trojan') { ctx.fillStyle = '#fca5a5'; ctx.fillRect(x + 4, y + 23, 7, 3); ctx.fillRect(x + 20, y + 23, 7, 3); }
        }
        ctx.shadowBlur = 0;
        // Compact health bar above each enemy
        ctx.fillStyle = '#111827'; ctx.fillRect(x + 3, y - 7, 24, 4);
        ctx.fillStyle = enemy.hp <= 1 ? '#f87171' : '#4ade80';
        ctx.fillRect(x + 4, y - 6, 22 * Math.max(0, enemy.hp / enemy.maxHp), 2);
        ctx.fillStyle = '#f8fafc'; ctx.font = '7px monospace'; ctx.textAlign = 'center';
        ctx.fillText(enemy.name, x + enemy.width / 2, y - 9);
        ctx.restore();
    }

    function drawCombatEffect(now, theme) {
        if (now >= attackAnimationUntil) return;
        const dirs = { up:[0,-1], down:[0,1], left:[-1,0], right:[1,0] };
        const d = dirs[player.direction] || dirs.down;
        const cx = player.x + player.width / 2 + d[0] * 29;
        const cy = player.y + player.height / 2 + d[1] * 25;
        const fade = Math.max(0, (attackAnimationUntil - now) / 170);
        ctx.save(); ctx.globalAlpha = fade; ctx.fillStyle = '#fef08a'; ctx.shadowBlur = 12; ctx.shadowColor = theme.glow;
        if (d[0] !== 0) {
            ctx.fillRect(cx - 3, cy - 12, 6, 24); ctx.fillRect(cx + d[0] * 5, cy - 7, 4, 14);
        } else {
            ctx.fillRect(cx - 12, cy - 3, 24, 6); ctx.fillRect(cx - 7, cy + d[1] * 5, 14, 4);
        }
        ctx.restore();
    }

    // Draw themed, procedurally-generated scenery so every stage looks different
    // even when no external asset pack is installed.
    function drawScenery(theme, now) {
        const level = LevelManager.currentLevel;
        const t = now / 1000;
        const pulse = 0.55 + (Math.sin(t * 2.4) + 1) * 0.18;

        ctx.save();
        ctx.imageSmoothingEnabled = false;

        // Repeating metal floor plates, tiny bolts, and illuminated edge strips.
        ctx.globalAlpha = 0.32;
        ctx.strokeStyle = theme.glow;
        ctx.lineWidth = 1;
        for (let x = 16; x < canvas.width; x += 64) {
            for (let y = 16; y < canvas.height; y += 64) {
                ctx.strokeRect(x, y, 48, 48);
                ctx.fillStyle = theme.accent;
                ctx.fillRect(x + 4, y + 4, 3, 3);
                ctx.fillRect(x + 41, y + 4, 3, 3);
                ctx.fillRect(x + 4, y + 41, 3, 3);
                ctx.fillRect(x + 41, y + 41, 3, 3);
            }
        }
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = theme.accent;
        ctx.fillRect(42, 48, 716, 3);
        ctx.fillRect(42, 548, 716, 3);
        ctx.globalAlpha = pulse;
        ctx.fillStyle = theme.glow;
        ctx.fillRect(45, 49, 52, 2);
        ctx.fillRect(703, 549, 52, 2);
        ctx.globalAlpha = 1;

        const screen = (x, y, w, h, title, accent = theme.glow) => {
            ctx.save();
            ctx.shadowBlur = 8 * pulse;
            ctx.shadowColor = accent;
            ctx.fillStyle = '#020617';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = theme.accent;
            ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
            ctx.fillStyle = '#07111f';
            ctx.fillRect(x + 5, y + 6, w - 10, h - 11);
            ctx.fillStyle = accent;
            ctx.fillRect(x + 7, y + 8, Math.max(5, (w - 14) * (0.45 + 0.3 * (Math.sin(t * 2 + x) + 1) / 2)), 2);
            for (let i = 0; i < 3; i++) {
                const ww = Math.max(5, w - 20 - ((i * 7 + level * 3) % Math.max(8, w - 18)) * 0.45);
                ctx.fillStyle = i === 0 ? accent : '#31536a';
                ctx.fillRect(x + 7, y + 14 + i * 4, ww, 2);
            }
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#dbeafe';
            ctx.font = '6px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(title, x + 5, y + h - 3);
            ctx.restore();
        };

        const chip = (x, y, size, accent = theme.glow) => {
            ctx.save();
            ctx.shadowBlur = 7 * pulse;
            ctx.shadowColor = accent;
            ctx.fillStyle = '#020617'; ctx.fillRect(x, y, size, size);
            ctx.fillStyle = theme.accent; ctx.fillRect(x + 3, y + 3, size - 6, size - 6);
            ctx.fillStyle = accent; ctx.fillRect(x + size * 0.35, y + size * 0.35, size * 0.3, size * 0.3);
            ctx.strokeStyle = accent; ctx.lineWidth = 2;
            for (let i = 0; i < 4; i++) {
                const off = 4 + i * (size - 8) / 3;
                ctx.beginPath(); ctx.moveTo(x - 4, y + off); ctx.lineTo(x + 1, y + off); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(x + size - 1, y + off); ctx.lineTo(x + size + 4, y + off); ctx.stroke();
            }
            ctx.restore();
        };

        // Per-level set dressing. Props stay close to walls/corners so paths remain clear.
        switch (level) {
            case 1: // Computer lab
                screen(62, 174, 70, 38, 'CPU LAB', '#38bdf8');
                screen(660, 176, 70, 38, 'MEMORY', '#34d399');
                chip(180, 455, 30, '#38bdf8'); chip(584, 465, 30, '#34d399');
                break;
            case 2: // Hardware repair room
                screen(63, 174, 72, 38, 'REPAIR', '#f59e0b');
                chip(175, 458, 34, '#fbbf24'); chip(592, 466, 30, '#fb923c');
                ctx.fillStyle = '#854d0e'; ctx.fillRect(650, 474, 75, 6);
                ctx.fillStyle = '#fbbf24'; ctx.fillRect(656, 470, 10, 4); ctx.fillRect(677, 470, 10, 4); ctx.fillRect(698, 470, 10, 4);
                break;
            case 3: // Binary world
                ctx.font = '10px monospace'; ctx.textAlign = 'left';
                for (let i = 0; i < 8; i++) {
                    ctx.globalAlpha = 0.25 + (i % 3) * 0.1;
                    ctx.fillStyle = i % 2 ? '#c4b5fd' : '#a78bfa';
                    const y = 178 + i * 14;
                    ctx.fillText((i % 2 ? '101101' : '010011') + ' ' + (i % 3 ? '110' : '001'), 570 + (i % 2) * 8, y);
                }
                ctx.globalAlpha = 1;
                chip(170, 462, 30, '#a78bfa'); chip(635, 475, 26, '#c4b5fd');
                break;
            case 4: // Network maze
                ctx.globalAlpha = 0.45; ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2;
                const net = [[64,180],[190,225],[280,305],[510,295],[675,225],[695,470]];
                ctx.beginPath(); ctx.moveTo(net[0][0], net[0][1]);
                for (let i = 1; i < net.length; i++) { ctx.lineTo(net[i][0], net[i][1]); }
                ctx.stroke();
                for (const [nx, ny] of net) {
                    ctx.fillStyle = '#042f3b'; ctx.fillRect(nx - 5, ny - 5, 10, 10);
                    ctx.fillStyle = '#67e8f9'; ctx.fillRect(nx - 2, ny - 2, 4, 4);
                }
                ctx.globalAlpha = 1;
                screen(62, 465, 80, 42, 'ROUTER', '#22d3ee');
                break;
            case 5: // Cyber security
                screen(62, 175, 78, 42, 'FIREWALL', '#f472b6');
                screen(650, 470, 78, 42, 'THREAT SCAN', '#fb7185');
                ctx.save(); ctx.globalAlpha = 0.22 + 0.12 * Math.sin(t * 3);
                ctx.fillStyle = '#ec4899'; ctx.fillRect(164, 188, 3, 95); ctx.fillRect(170, 188, 2, 95);
                ctx.fillRect(555, 318, 3, 95); ctx.fillRect(561, 318, 2, 95); ctx.restore();
                break;
            case 6: // Coding dungeon
                screen(62, 174, 88, 42, 'CODE.EXE', '#34d399');
                ctx.font = '9px monospace'; ctx.textAlign = 'left';
                ctx.fillStyle = '#6ee7b7'; ctx.globalAlpha = 0.75;
                ['if (sys)', '{ run(); }', 'return OK;'].forEach((line, i) => ctx.fillText(line, 608, 180 + i * 13));
                ctx.globalAlpha = 1;
                chip(178, 460, 28, '#34d399');
                break;
            case 7: // OS control room
                screen(62, 174, 85, 42, 'TASK MANAGER', '#60a5fa');
                screen(645, 174, 85, 42, 'PROCESSES', '#93c5fd');
                ctx.fillStyle = '#1d4ed8'; ctx.fillRect(83, 471, 64, 5);
                ctx.fillStyle = '#60a5fa'; ctx.fillRect(83, 471, 38 + Math.sin(t * 2) * 8, 5);
                break;
            case 8: // Database vault
                screen(62, 174, 78, 42, 'SQL VAULT', '#c084fc');
                screen(650, 466, 78, 42, 'DB STATUS', '#a78bfa');
                // pixel-art database barrels
                for (const [cx, cy] of [[184, 474], [590, 177]]) {
                    ctx.fillStyle = '#312e81'; ctx.fillRect(cx, cy + 4, 28, 24);
                    ctx.fillStyle = '#7c3aed'; ctx.fillRect(cx, cy, 28, 7);
                    ctx.fillStyle = '#c4b5fd'; ctx.fillRect(cx + 3, cy + 2, 22, 2);
                    ctx.strokeStyle = '#a78bfa'; ctx.strokeRect(cx, cy + 4, 28, 24);
                }
                break;
            case 9: // Data recovery
                screen(62, 174, 82, 42, 'RECOVERY', '#2dd4bf');
                screen(648, 466, 82, 42, 'RESTORE', '#5eead4');
                ctx.fillStyle = '#134e4a'; ctx.fillRect(174, 473, 96, 10);
                ctx.fillStyle = '#2dd4bf'; ctx.fillRect(177, 476, (50 + 40 * Math.sin(t * 1.5)), 4);
                for (let i = 0; i < 5; i++) {
                    ctx.globalAlpha = 0.45 + 0.3 * Math.sin(t * 2 + i);
                    ctx.fillStyle = i % 2 ? '#5eead4' : '#99f6e4';
                    ctx.fillRect(590 + i * 15, 230 + (i % 2) * 8, 4, 4);
                }
                ctx.globalAlpha = 1;
                break;
            case 10: // corrupted core arena
                screen(62, 174, 75, 40, 'CORE LOCK', '#fb7185');
                screen(650, 470, 75, 40, 'CORE LINK', '#f43f5e');
                ctx.save(); ctx.translate(600, 290);
                for (let ring = 0; ring < 3; ring++) {
                    ctx.beginPath();
                    ctx.strokeStyle = ring % 2 ? '#be123c' : '#fb7185';
                    ctx.globalAlpha = 0.16 + 0.09 * Math.sin(t * 2 + ring);
                    ctx.lineWidth = 2;
                    ctx.ellipse(0, 0, 44 + ring * 13 + Math.sin(t * 2 + ring) * 3, 24 + ring * 8, t * (ring % 2 ? -0.2 : 0.2), 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.restore(); ctx.globalAlpha = 1;
                // Red energy fissures are floor graphics, not obstacles.
                ctx.strokeStyle = '#fb7185'; ctx.globalAlpha = 0.2; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(430, 95); ctx.lineTo(447, 112); ctx.lineTo(439, 126); ctx.lineTo(456, 143); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(330, 482); ctx.lineTo(350, 463); ctx.lineTo(344, 448); ctx.lineTo(360, 434); ctx.stroke();
                ctx.globalAlpha = 1;
                break;
        }

        // Ambient drifting pixel sparks. Deterministic motion avoids per-frame randomness flicker.
        if (!particleToggle || particleToggle.checked) {
            for (let i = 0; i < 24; i++) {
                const speed = 8 + (i % 5) * 4;
                const px = 48 + ((i * 97 + t * speed * (i % 2 ? 1 : -1) + 900) % 704);
                const py = 65 + ((i * 53 + Math.sin(t * 0.8 + i) * 12) % 460);
                const twinkle = 0.18 + ((Math.sin(t * 3 + i) + 1) * 0.12);
                ctx.globalAlpha = twinkle;
                ctx.fillStyle = i % 4 === 0 ? '#ffffff' : theme.glow;
                ctx.fillRect(px, py, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2);
            }
        }
        ctx.globalAlpha = 1;

        // A soft vertical scanner sweeps through the room for a living digital atmosphere.
        const scanX = (now * 0.045) % canvas.width;
        ctx.globalAlpha = 0.07;
        ctx.fillStyle = theme.glow;
        ctx.fillRect(scanX, 52, 2, canvas.height - 104);
        ctx.globalAlpha = 1;
        ctx.restore();
    }

    function drawPostProcessing(theme) {
        const now = performance.now();
        // Subtle 5px scanlines give a retro monitor finish without obscuring UI/gameplay.
        ctx.save();
        ctx.globalAlpha = 0.045;
        ctx.fillStyle = '#020617';
        for (let y = 0; y < canvas.height; y += 5) ctx.fillRect(0, y, canvas.width, 1);
        ctx.globalAlpha = 1;
        const vignette = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 130, canvas.width / 2, canvas.height / 2, 470);
        vignette.addColorStop(0, 'rgba(0,0,0,0)');
        vignette.addColorStop(1, 'rgba(0,0,0,0.38)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Corner pixels pulse in the current level's accent color.
        ctx.globalAlpha = 0.25 + 0.12 * Math.sin(now / 360);
        ctx.fillStyle = theme.glow;
        [[8, 8], [canvas.width - 12, 8], [8, canvas.height - 12], [canvas.width - 12, canvas.height - 12]].forEach(([x, y]) => {
            ctx.fillRect(x, y, 4, 4);
        });
        ctx.restore();
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const theme = levelThemes[LevelManager.currentLevel] || levelThemes[1];
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = theme.floor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (assetReady.tileset && gameAssets.tileset.naturalWidth >= 32 && gameAssets.tileset.naturalHeight >= 32) {
            for (let x = 0; x < canvas.width; x += 32) {
                for (let y = 0; y < canvas.height; y += 32) {
                    ctx.drawImage(gameAssets.tileset, 16, 16, 16, 16, x, y, 32, 32);
                    ctx.fillStyle = 'rgba(4, 10, 24, 0.35)'; ctx.fillRect(x, y, 32, 32);
                }
            }
        } else {
            ctx.strokeStyle = theme.grid;
            ctx.lineWidth = 1;
            const ts = 32;
            for (let x = 0; x < canvas.width; x += ts) {
                for (let y = 0; y < canvas.height; y += ts) {
                    ctx.strokeRect(x, y, ts, ts);
                    if (((x / ts) + (y / ts) + LevelManager.currentLevel) % 3 === 0) {
                        ctx.fillStyle = theme.accent; ctx.fillRect(x + 7, y + 7, 3, 3);
                    }
                }
            }
            // glowing circuit paths give each level a themed, readable sci-fi floor
            ctx.strokeStyle = theme.glow; ctx.globalAlpha = 0.20; ctx.lineWidth = 2;
            for (let k = 0; k < 5; k++) {
                const yy = 70 + k * 105;
                ctx.beginPath(); ctx.moveTo(45, yy); ctx.lineTo(130 + (k % 2) * 65, yy);
                ctx.lineTo(155 + (k % 2) * 65, yy + 18); ctx.lineTo(270, yy + 18); ctx.stroke();
            }
            ctx.globalAlpha = 1;
        }

        drawScenery(theme, performance.now());

        for (let w of walls) {
            ctx.fillStyle = theme.accent;
            ctx.fillRect(w.x, w.y, w.width, w.height);
            ctx.strokeStyle = theme.glow;
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#00f0ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(w.x, w.y, w.width, w.height);
            ctx.shadowBlur = 0;
        }

        for (let f of furniture) {
            const propAsset = (assetReady.crates && gameAssets.crates.naturalWidth >= 16) ? gameAssets.crates : null;
            if (propAsset) {
                ctx.drawImage(propAsset, 0, 0, 16, 16, f.x, f.y, f.width, f.height);
            } else {
                // Pixel-art server cabinets with vents, indicator lights and shadow.
                ctx.fillStyle = '#050b16'; ctx.fillRect(f.x + 3, f.y + 4, f.width, f.height);
                ctx.fillStyle = theme.accent; ctx.fillRect(f.x, f.y, f.width, f.height);
                ctx.fillStyle = '#0a1220'; ctx.fillRect(f.x + 7, f.y + 5, f.width - 14, f.height - 10);
                ctx.strokeStyle = theme.glow; ctx.lineWidth = 2; ctx.strokeRect(f.x, f.y, f.width, f.height);
                for (let v = 0; v < 3; v++) {
                    ctx.fillStyle = (Math.floor(Date.now() / 300 + v) % 2 === 0) ? '#34d399' : '#ef4444';
                    ctx.fillRect(f.x + 13 + v * 16, f.y + 10, 4, 4);
                    ctx.fillStyle = '#38bdf8'; ctx.fillRect(f.x + 11, f.y + 20 + v * 4, f.width - 22, 2);
                }
            }
        }

        const npcs = NPCManager.npcsByLevel[LevelManager.currentLevel] || [];
        for (const npc of npcs) {
            drawNpcPixelArt(npc, performance.now(), theme);
            ctx.fillStyle = npc.accent || theme.glow;
            ctx.font = '8px Orbitron'; ctx.textAlign = 'center';
            ctx.fillText(npc.type, npc.x + npc.width / 2, npc.y - 8);
            const playerNearNpc = Math.hypot((player.x + player.width / 2) - (npc.x + npc.width / 2), (player.y + player.height / 2) - (npc.y + npc.height / 2)) < 55;
            if (playerNearNpc) {
                ctx.fillStyle = '#fef08a'; ctx.fillRect(npc.x + 13, npc.y - 15, 6, 4);
                ctx.fillStyle = '#0f172a'; ctx.font = '6px monospace'; ctx.fillText('E', npc.x + 16, npc.y - 12);
            }
        }

        for (const enemy of EnemyManager.enemies) {
            if (enemy.alive) drawEnemyPixelArt(enemy, performance.now(), theme);
        }

        if (LevelManager.currentLevel === 10) {
            const bx = 566, by = 246, bw = 68, bh = 78;
            if (assetReady.guard && gameAssets.guard.naturalWidth >= 16 && gameAssets.guard.naturalHeight >= 16) {
                const gFrame = Math.floor(Date.now() / 220) % 4;
                ctx.drawImage(gameAssets.guard, gFrame * 16, 0, 16, 16, bx, by, bw, bh);
            } else {
                // Pixel-art Corrupted Core boss fallback.
                const pulse = Math.floor(Date.now() / 220) % 2;
                ctx.save(); ctx.shadowBlur = 14; ctx.shadowColor = '#fb7185';
                ctx.fillStyle = '#4c102b'; ctx.fillRect(bx + 13, by + 12, 42, 46);
                ctx.fillStyle = '#9f1239'; ctx.fillRect(bx + 7, by + 20, 54, 31);
                ctx.fillStyle = '#e11d48'; ctx.fillRect(bx + 17, by + 5, 34, 10);
                ctx.fillRect(bx + 2, by + 27, 8, 18); ctx.fillRect(bx + 58, by + 27, 8, 18);
                ctx.fillStyle = pulse ? '#fef08a' : '#fb7185'; ctx.fillRect(bx + 18, by + 24, 10, 6); ctx.fillRect(bx + 40, by + 24, 10, 6);
                ctx.fillStyle = '#1f0820'; ctx.fillRect(bx + 26, by + 39, 17, 9);
                ctx.fillStyle = '#fb7185'; ctx.fillRect(bx + 30, by + 59, 8, 11); ctx.fillRect(bx + 15, by + 68, 10, 5); ctx.fillRect(bx + 43, by + 68, 10, 5);
                ctx.restore();
                ctx.fillStyle = '#fecdd3'; ctx.font = 'bold 10px Orbitron'; ctx.textAlign = 'center'; ctx.fillText('CORRUPTED CORE', bx + bw / 2, by - 7);
            }
        }

        const currentItems = CollectiblesManager.getCurrentItems();
        for (let item of currentItems) {
            ctx.save();
            ctx.shadowBlur = 10;
            ctx.shadowColor = item.type === 'chip' ? '#00f0ff' : (item.type === 'crystal' ? '#c084fc' : '#fbbf24');
            ctx.fillStyle = item.type === 'chip' ? '#00f0ff' : (item.type === 'crystal' ? '#a855f7' : '#fbbf24');
            ctx.fillRect(item.x, item.y, item.width, item.height);
            ctx.restore();

            ctx.fillStyle = '#050814';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            let icon = item.type === 'chip' ? '💾' : (item.type === 'crystal' ? '💎' : '🔑');
            ctx.fillText(icon, item.x + item.width / 2, item.y + item.height / 2 + 4);
        }

        // Draw three separate answer stations; each station belongs to one question.
        for (const station of questionStations) {
            const solved = solvedStationIndexes.has(station.index);
            const locked = LevelManager.currentLevel === 10 && station.index !== BossManager.phase - 1 && !solved;
            const frameColor = solved ? '#34d399' : (locked ? '#64748b' : theme.glow);
            const screenColor = solved ? '#166534' : (locked ? '#334155' : (LevelManager.currentLevel === 10 ? '#9f1239' : '#075985'));
            const pulse = Math.sin(Date.now() / 180 + station.index) * 3 + 7;
            ctx.save();
            ctx.shadowBlur = solved ? 4 : pulse;
            ctx.shadowColor = frameColor;
            ctx.fillStyle = '#050b16';
            ctx.fillRect(station.x + 3, station.y + 5, station.width, station.height - 2);
            ctx.fillStyle = locked ? '#1e293b' : (LevelManager.currentLevel === 10 ? '#3f1521' : '#172554');
            ctx.fillRect(station.x, station.y, station.width, station.height - 4);
            ctx.strokeStyle = frameColor;
            ctx.lineWidth = 2;
            ctx.strokeRect(station.x, station.y, station.width, station.height - 4);
            ctx.shadowBlur = 0;

            if (assetReady.computer && gameAssets.computer.naturalWidth >= 16 && gameAssets.computer.naturalHeight >= 16) {
                const cFrame = (solved || locked) ? 16 : 0;
                ctx.drawImage(gameAssets.computer, cFrame, 0, 16, 16, station.x + 5, station.y + 4, station.width - 10, 25);
                if (locked) {
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
                    ctx.fillRect(station.x + 5, station.y + 4, station.width - 10, 25);
                }
            } else {
                ctx.fillStyle = '#020617';
                ctx.fillRect(station.x + 6, station.y + 5, station.width - 12, 24);
                ctx.fillStyle = screenColor;
                ctx.fillRect(station.x + 9, station.y + 8, station.width - 18, 17);
                ctx.fillStyle = solved ? '#86efac' : (locked ? '#94a3b8' : '#67e8f9');
                ctx.fillRect(station.x + 12, station.y + 12, 4, 3);
                ctx.fillRect(station.x + 19, station.y + 12, 10, 2);
                ctx.fillRect(station.x + 12, station.y + 18, station.width - 24, 2);
            }
            ctx.fillStyle = solved ? '#34d399' : (locked ? '#94a3b8' : '#fbbf24');
            ctx.fillRect(station.x + 8, station.y + station.height - 9, 5, 3);
            ctx.fillRect(station.x + 17, station.y + station.height - 9, 5, 3);
            ctx.fillStyle = '#e2e8f0';
            ctx.font = 'bold 8px Orbitron';
            ctx.textAlign = 'center';
            ctx.fillText(solved ? 'DONE' : (locked ? 'LOCKED' : station.label), station.x + station.width / 2, station.y - 7);
            // Animated pixel sparks around each terminal; solved nodes use a green success glow.
            if (!solved && (!particleToggle || particleToggle.checked)) {
                const sparkT = performance.now() / 180 + station.index * 2;
                ctx.globalAlpha = 0.55;
                ctx.fillStyle = frameColor;
                for (let si = 0; si < 4; si++) {
                    const sx = station.x + 4 + ((si * 11 + Math.floor(sparkT * 3)) % (station.width - 8));
                    const sy = station.y - 2 - ((si * 7 + Math.floor(sparkT * 2)) % 13);
                    ctx.fillRect(sx, sy, 2, 2);
                }
                ctx.globalAlpha = 1;
            }
            ctx.restore();
        }

        const doorPulse = Math.sin(Date.now() / 150) * 8 + 12;
        if (assetReady.portal && gameAssets.portal.naturalWidth >= 16 && gameAssets.portal.naturalHeight >= 16) {
            const frames = Math.max(1, Math.floor(gameAssets.portal.naturalWidth / 16));
            const frame = door.isOpen ? (Math.floor(Date.now() / 180) % frames) : 0;
            ctx.drawImage(gameAssets.portal, frame * 16, 0, 16, 16, door.x - 4, door.y - 4, door.width + 8, door.height + 8);
            ctx.strokeStyle = door.isOpen ? '#10b981' : '#ef4444'; ctx.lineWidth = 2; ctx.strokeRect(door.x, door.y, door.width, door.height);
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px Orbitron'; ctx.textAlign = 'center';
            ctx.fillText(door.isOpen ? 'EXIT' : 'LOCKED', door.x + door.width / 2, door.y + door.height / 2 + 4);
        } else {
            ctx.fillStyle = door.isOpen ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.2)';
            ctx.fillRect(door.x, door.y, door.width, door.height);
            ctx.strokeStyle = door.isOpen ? '#10b981' : '#ef4444';
            ctx.shadowBlur = doorPulse; ctx.shadowColor = door.isOpen ? '#10b981' : '#ef4444';
            ctx.lineWidth = 3; ctx.strokeRect(door.x, door.y, door.width, door.height); ctx.shadowBlur = 0;
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px Orbitron'; ctx.textAlign = 'center';
            ctx.fillText(door.isOpen ? 'EXIT' : 'LOCKED', door.x + door.width / 2, door.y + door.height / 2 + 4);
        }

        drawParticles();

        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath(); ctx.ellipse(player.x + player.width / 2, player.y + player.height - 1, 11, 4, 0, 0, Math.PI * 2); ctx.fill();
        if (performance.now() < playerInvulnerableUntil && Math.floor(performance.now() / 100) % 2 === 0) ctx.globalAlpha = 0.45;

        if (assetReady.player && gameAssets.player.naturalWidth >= 16 && gameAssets.player.naturalHeight >= 16) {
            // the_kid_spritesheet.png uses 16x16 frames in a single horizontal strip (160x16 = 10 frames)
            const cell = 16;
            const totalFrames = Math.max(1, Math.floor(gameAssets.player.naturalWidth / cell));
            const frame = player.isMoving ? (1 + (player.walkFrame % Math.min(4, Math.max(1, totalFrames - 1)))) : 0;
            ctx.save();
            if (player.direction === 'left') {
                ctx.translate(player.x + player.width / 2, 0);
                ctx.scale(-1, 1);
                ctx.drawImage(gameAssets.player, frame * cell, 0, cell, cell,
                    -(player.width + 8) / 2, player.y - 4, player.width + 8, player.height + 8);
            } else {
                ctx.drawImage(gameAssets.player, frame * cell, 0, cell, cell,
                    player.x - 4, player.y - 4, player.width + 8, player.height + 8);
            }
            ctx.restore();
            // Small customization accents remain visible on top of the sprite.
            ctx.globalAlpha = 0.52; ctx.fillStyle = outfitColors[playerCustom.outfit] || outfitColors.blue;
            ctx.fillRect(player.x + 9, player.y + 15, 14, 8); ctx.globalAlpha = 1;
            if (playerCustom.hair === 'helmet') {
                ctx.fillStyle = '#94a3b8'; ctx.fillRect(player.x + 8, player.y + 1, 17, 7);
                ctx.fillStyle = '#22d3ee'; ctx.fillRect(player.x + 10, player.y + 6, 13, 2);
            } else {
                ctx.fillStyle = playerCustom.hairColor || '#f8fafc'; ctx.fillRect(player.x + 10, player.y + 2, 11, 3);
                if (playerCustom.hair === 'spiky') {
                    ctx.fillRect(player.x + 11, player.y - 1, 3, 4); ctx.fillRect(player.x + 16, player.y - 3, 3, 6); ctx.fillRect(player.x + 20, player.y, 3, 3);
                }
            }
        } else {
            // Fallback pixel character composed from several body parts—not a placeholder square.
            drawAvatarArt(ctx, player.x, player.y, 1, player.direction);
            if (player.direction === 'up') {
                ctx.fillStyle = '#334155'; ctx.fillRect(player.x + 10, player.y + 6, 12, 5);
            }
            if (player.isMoving) {
                const legOffset = player.walkFrame % 2 === 0 ? 1 : -1;
                ctx.fillStyle = '#152744';
                ctx.fillRect(player.x + 8, player.y + player.height - 5 + legOffset, 6, 4);
                ctx.fillRect(player.x + player.width - 14, player.y + player.height - 5 - legOffset, 6, 4);
            }
        }
        ctx.globalAlpha = 1;
        drawCombatEffect(performance.now(), theme);
        // Small combat HUD shows how many enemies still guard the exit.
        const remainingEnemies = EnemyManager.aliveCount();
        ctx.save();
        ctx.fillStyle = 'rgba(3, 7, 18, 0.80)'; ctx.fillRect(315, 525, 170, 23);
        ctx.strokeStyle = remainingEnemies ? '#fb7185' : '#34d399'; ctx.lineWidth = 1; ctx.strokeRect(315, 525, 170, 23);
        ctx.fillStyle = remainingEnemies ? '#fda4af' : '#86efac'; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText(remainingEnemies ? `ENEMIES LEFT: ${remainingEnemies}` : 'AREA CLEARED!', 400, 540);
        ctx.restore();

        drawPostProcessing(theme);
    }

    function gameLoop() {
        if (gameState !== 'PLAYING') return;
        update();
        draw();
        animationFrameId = requestAnimationFrame(gameLoop);
    }
});