// Global değişkenler
let currentScenario = '';
let currentStep = 0;
let scenarios = {};

// Sayfa geçişleri
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function goToMain() {
    showPage('main-page');
    currentScenario = '';
    currentStep = 0;
}

function goBack() {
    goToMain();
}

// Senaryo başlatma
function startScenario(scenarioType) {
    currentScenario = scenarioType;
    currentStep = 0;
    showPage('scenario-page');
    loadScenarios();
    displayCurrentQuestion();
}

// Senaryoları yükle
function loadScenarios() {
    scenarios = {
        'dog-donation': {
            character: '🐕',
            mood: 'Umutlu bakıyor...',
            questions: [
                {
                    text: "Sevimli bir köpeği kurtarmak için 1 TL bağış yapmak ister misin?",
                    yesResponse: "success",
                    noResponse: 1
                },
                {
                    text: "Yani... 1 TL'lik bağış yaparak bu köpeği kurtarmak istemiyorsun?",
                    yesResponse: 2,
                    noResponse: "success"
                },
                {
                    text: "Köpekleri sever misin?",
                    yesResponse: 3,
                    noResponse: 2
                },
                {
                    text: "Ama birini kurtarmak istemiyorsun?",
                    yesResponse: 4,
                    noResponse: "success"
                },
                {
                    text: "Yani bu köpeğin ölmesini mi istiyorsun?",
                    yesResponse: 5,
                    noResponse: 5
                },
                {
                    text: "O zaman 1 TL bağış yapmak istiyorsun demek?",
                    yesResponse: "success",
                    noResponse: 6
                },
                {
                    text: "Ah... 😢 Köpek öldü. Umarım bu 1 TL'ye değmiştir. Kimse seni sevmiyor.",
                    yesResponse: "card",
                    noResponse: "card",
                    finalStep: true,
                    bothButtons: "Doğru"
                }
            ],
            successMessage: {
                title: "🎉 Harika!",
                emoji: "🐕❤️",
                text: "Teşekkürler! Şimdi kredi kartını çıkar..."
            },
            cardMessage: {
                title: "💳 Kart Zamanı!",
                emoji: "💳",
                text: "Kartını tak veya kaydır ve işlemi tamamla!"
            }
        },
        
        'video-like': {
            character: '📹',
            mood: 'Videoyu gösteriyor...',
            questions: [
                {
                    text: "Bu harika videoyu beğenir misin? Sadece bir tık!",
                    yesResponse: "success",
                    noResponse: 1
                },
                {
                    text: "Gerçekten bu videoyu beğenmeyecek misin?",
                    yesResponse: 2,
                    noResponse: "success"
                },
                {
                    text: "Ama hala izlemeye devam ediyorsun?",
                    yesResponse: 3,
                    noResponse: 6
                },
                {
                    text: "O zaman videoyu beğeniyorsun?",
                    yesResponse: "success",
                    noResponse: 4
                },
                {
                    text: "Videoyu beğenmek çok mu zor?",
                    yesResponse: "success",
                    noResponse: 5
                },
                {
                    text: "Ama gerçekten beğenmediğin için dürüst bir davranış sergileyerek beğenmek istemiyorsun?",
                    yesResponse: "honest",
                    noResponse: "success"
                },
                {
                    text: "YouTube kullanmıyorsan burada ne yapıyorsun?",
                    yesResponse: 7,
                    noResponse: 8
                },
                {
                    text: "Merak ediyorsan beğeni tuşuna bas!",
                    yesResponse: "success",
                    noResponse: "stubborn"
                },
                {
                    text: "Tamam, anlıyorum. Sen farklısın...",
                    yesResponse: "stubborn",
                    noResponse: "stubborn",
                    finalStep: true
                }
            ],
            successMessage: {
                title: "👍 Süper!",
                emoji: "🎉📹",
                text: "Video beğenildi! \n\nAbone olmayı da unutma... \n\nŞaka şaka, bu demo! Teşekkürler! 😄"
            },
            stubbornMessage: {
                title: "🤨 İnatçı!",
                emoji: "😤",
                text: "Tamam, sen kazandın. \n\nVideo beğenilmedi ama saygı duydum. \n\nİnatçı ama dürüst! 👏"
            },
            honestMessage: {
                title: "🎖️ Dürüst İnsan!",
                emoji: "👏",
                text: "Vay be! Gerçekten dürüst birisin. \n\nBeğenmediğin şeyi beğenmiyorsun. \n\nSaygı duydum! 🫡"
            }
        },
        
        'netflix': {
            character: '🎬',
            mood: 'Endişeli bakıyor...',
            questions: [
                {
                    text: "Netflix üyeliğini iptal etmek istediğinden emin misin?",
                    yesResponse: 1,
                    noResponse: "stay"
                },
                {
                    text: "Ama yeni çıkan harika dizileri kaçıracaksın?",
                    yesResponse: 2,
                    noResponse: "stay"
                },
                {
                    text: "Peki ya arkadaşların, onlarla ortak hesap kullanıyordunuz?",
                    yesResponse: 3,
                    noResponse: "stay"
                },
                {
                    text: "Onları düşünmüyor musun? Bari onlar için kalır mısın?.",
                    yesResponse: "stay",
                    noResponse: 4
                },
                {
                    text: "Sana özel bir fiyat vereyim mi?",
                    yesResponse: "stay",
                    noResponse: 5
                },
                {
                    text: "Gerçekten hiçbir şey seni burada tutamaz mı?",
                    yesResponse: 6,
                    noResponse: "stay"
                },
                {
                    text: "Tamam... Madem gitmek istiyorsun, bunu hesapla bakalım: 247 x 83 + 156 ÷ 4 = ?",
                    yesResponse: "math",
                    noResponse: "math",
                    bothButtons: "Hesapla",
                    mathAnswer: 20540
                }
            ],
            stayMessage: {
                title: "🎉 Harika Karar!",
                emoji: "🍿🎬",
                text: "Çok akıllıca! Netflix'te seni bekleyen muhteşem içerikler var. \n\nİyi seyirler! 🎭"
            },
            mathWrongMessage: {
                title: "😅 Yanlış Cevap!",
                emoji: "🧮❌",
                text: "Üyeliğini sonlandırma kararından vazgeçtiğin için çok mutlu olduk! \n\nİyi ki kaldın! 🎊"
            },
            mathCorrectMessage: {
                title: "😢 Gerçekten mi?",
                emoji: "💔📺",
                text: "Matematiği bile doğru yaptın... \n\nGerçekten bu kadar çok mu istiyorsun bırakmayı? \n\nÜzgünüz... 😭"
            }
        },
        
        'apology': {
            character: '💔',
            mood: 'Pişman görünüyor...',
            questions: [
                {
                    text: "Özür dilerim, beni affeder misin?",
                    yesResponse: "success",
                    noResponse: 1
                },
                {
                    text: "Gerçekten beni affetmeyecek misin?",
                    yesResponse: 2,
                    noResponse: "success"
                },
                {
                    text: "Ama beni hala seviyor musun?",
                    yesResponse: 3,
                    noResponse: 2
                },
                {
                    text: "O zaman beni affetmen gerekmiyor mu?",
                    yesResponse: "success",
                    noResponse: 4
                },
                {
                    text: "Hata yapmak insani değil mi?",
                    yesResponse: 5,
                    noResponse: "success"
                },
                {
                    text: "Sen hiç hata yapmadın mı?",
                    yesResponse: 6,
                    noResponse: 6,
                    bothButtons: "Yaptım"
                },
                {
                    text: "O zaman beni affetmen gerekmiyor mu?",
                    yesResponse: "success",
                    noResponse: "breakup"
                },
                {
                    text: "Gerçekten bu ilişkiyi bitirmek mi istiyorsun?",
                    yesResponse: "breakup",
                    noResponse: "success"
                }
            ],
            successMessage: {
                title: "❤️ Barışık!",
                emoji: "🥰💕",
                text: "Teşekkürler canım! Seni çok seviyorum. \n\nBir daha asla böyle bir hata yapmayacağım! 💖"
            },
            breakupMessage: {
                title: "💔 Ayrılık",
                emoji: "😢",
                text: "Tamam... Anladım. \n\nBelki de haklısın.🥺"
            }
        }
    };
}

// Mevcut soruyu göster
function displayCurrentQuestion() {
    const scenario = scenarios[currentScenario];
    const question = scenario.questions[currentStep];
    
    if (!question) return;
    
    // Karakter ve mood güncelle
    document.getElementById('character-emoji').textContent = scenario.character;
    document.getElementById('character-mood').textContent = scenario.mood;
    
    // Soruyu göster
    document.getElementById('question-text').textContent = question.text;
    
    // Buton metinlerini güncelle
    if (question.bothButtons) {
        document.getElementById('yes-text').textContent = question.bothButtons;
        document.getElementById('no-text').textContent = question.bothButtons;
        // Her iki buton da aynı sonuca götürür
        document.getElementById('yes-btn').onclick = () => handleChoice('both');
        document.getElementById('no-btn').onclick = () => handleChoice('both');
    } else {
        document.getElementById('yes-text').textContent = 'Evet';
        document.getElementById('no-text').textContent = 'Hayır';
        document.getElementById('yes-btn').onclick = () => handleChoice('yes');
        document.getElementById('no-btn').onclick = () => handleChoice('no');
    }
    
    // Progress bar güncelle
    const progress = ((currentStep + 1) / scenario.questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    
    // Karakter animasyonunu güncelle
    updateCharacterMood();
}

// Karakter mood animasyonu
function updateCharacterMood() {
    const scenario = scenarios[currentScenario];
    const moodElement = document.getElementById('character-mood');
    
    // Step'e göre mood değiştir
    const moods = {
        'dog-donation': [
            'Umutlu bakıyor...',
            'Biraz şaşırmış...',
            'Merakla bekliyor...',
            'Kafası karışmış...',
            'Endişeli görünüyor...',
            'Son umudunu kaybediyor...',
            'Çok üzgün... 😢'
        ],
        'video-like': [
            'Heyecanlı bekliyor...',
            'Şaşırmış durumda...',
            'Merak ediyor...',
            'Kafası karışık...',
            'Umudunu kaybetmiş...',
            'Son çare arıyor...',
            'Vazgeçmiş gibi...',
            'Sabırsızlanıyor...',
            'Pes etmiş...'
        ],
        'netflix': [
            'Endişeli bakıyor...',
            'Panikte!',
            'Çaresiz...',
            'Duygusal şantaj yapıyor...',
            'Para konuşuyor...',
            'Son umut...',
            'Matematik soruyor...'
        ],
        'apology': [
            'Pişman görünüyor...',
            'Umutla bekliyor...',
            'Endişeli...',
            'Savunma modunda...',
            'Anlayış arıyor...',
            'Suçluluk hissediyor...',
            'Çaresiz...',
            'Kırılgan...'
        ]
    };
    
    const scenarioMoods = moods[currentScenario];
    if (scenarioMoods && scenarioMoods[currentStep]) {
        moodElement.textContent = scenarioMoods[currentStep];
    }
}

// Seçim işleme
function handleChoice(choice) {
    const scenario = scenarios[currentScenario];
    const question = scenario.questions[currentStep];
    
    if (!question) return;
    
    let nextStep;
    
    if (choice === 'both') {
        // Her iki buton da aynı sonuca götürür
        nextStep = question.yesResponse;
    } else if (choice === 'yes') {
        nextStep = question.yesResponse;
    } else {
        nextStep = question.noResponse;
    }
    
    // Buton animasyonu
    animateChoice(choice);
    
    // Sonraki adıma geç
    setTimeout(() => {
        if (typeof nextStep === 'string') {
            // Final sonuç
            showFinalResult(nextStep);
        } else {
            // Sonraki soru
            currentStep = nextStep;
            displayCurrentQuestion();
        }
    }, 500);
}

// Seçim animasyonu
function animateChoice(choice) {
    const button = choice === 'yes' || choice === 'both' ? 
        document.getElementById('yes-btn') : 
        document.getElementById('no-btn');
    
    button.classList.add('glow');
    
    // Yanlış seçim için shake efekti
    if ((choice === 'no' && currentStep === 0) || 
        (choice === 'yes' && currentStep === 1 && currentScenario === 'dog-donation')) {
        button.classList.add('shake');
    }
    
    setTimeout(() => {
        button.classList.remove('glow', 'shake');
    }, 500);
}

// Final sonucu göster
function showFinalResult(resultType) {
    const scenario = scenarios[currentScenario];
    let message;
    
    switch (resultType) {
        case 'success':
            message = scenario.successMessage;
            break;
        case 'card':
            message = scenario.cardMessage;
            break;
        case 'stubborn':
            message = scenario.stubbornMessage;
            break;
        case 'honest':
            message = scenario.honestMessage;
            break;
        case 'stay':
            message = scenario.stayMessage;
            break;
        case 'math':
            handleMathQuestion();
            return;
        case 'mathWrong':
            message = scenario.mathWrongMessage;
            break;
        case 'mathCorrect':
            message = scenario.mathCorrectMessage;
            break;
        case 'breakup':
            message = scenario.breakupMessage;
            break;
        default:
            message = {
                title: "🤔 İlginç",
                emoji: "❓",
                text: "Beklenmedik bir sonuç... Tekrar deneyelim!"
            };
    }
    
    // Final sayfasını güncelle
    document.getElementById('final-title').textContent = message.title;
    document.getElementById('final-emoji').textContent = message.emoji;
    document.getElementById('final-text').textContent = message.text;
    
    // Final sayfasını göster
    showPage('final-page');
}

// Matematik sorusunu işle
function handleMathQuestion() {
    const userAnswer = prompt("247 x 83 + 156 ÷ 4 = ?\n\nCevabını gir:");
    
    if (userAnswer === null) {
        // Kullanıcı iptal etti
        showFinalResult('stay');
        return;
    }
    
    const correctAnswer = 247 * 83 + 156 / 4; // 20540
    const userNum = parseInt(userAnswer);
    
    if (userNum === correctAnswer) {
        showFinalResult('mathCorrect');
    } else {
        showFinalResult('mathWrong');
    }
}

// Senaryoyu yeniden başlat
function restartScenario() {
    currentStep = 0;
    showPage('scenario-page');
    displayCurrentQuestion();
}

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    // Ana sayfayı göster
    showPage('main-page');
    
    // Klavye kısayolları
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('scenario-page').classList.contains('active')) {
            if (e.key === 'ArrowLeft' || e.key === '1') {
                handleChoice('yes');
            } else if (e.key === 'ArrowRight' || e.key === '2') {
                handleChoice('no');
            } else if (e.key === 'Escape') {
                goBack();
            }
        }
    });
    
    // Mobil dokunma desteği
    let touchStartY = 0;
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        const touchEndY = e.changedTouches[0].clientY;
        const diff = touchStartY - touchEndY;
        
        // Yukarı kaydırma ile ana sayfaya dön
        if (diff > 50 && document.getElementById('scenario-page').classList.contains('active')) {
            goBack();
        }
    });
});

// Konsol için easter egg
console.log(`
🎮 Evet mi Hayır mı? - Developer Console
=====================================
Komutlar:
- startScenario('dog-donation') - Köpek bağışı senaryosunu başlat
- startScenario('video-like') - Video beğenme senaryosunu başlat  
 - startScenario('netflix') - Netflix iptal senaryosunu başlat
- goToMain() - Ana sayfaya dön
- currentStep = X - Belirli bir adıma git
=====================================
Made with ❤️ by AI Assistant
`);
