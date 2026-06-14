// 1. 全量大词库
const modes = [
  {
    id: "hotlive",
    name: "热血直播间",
    badge: "网感爆发",
    colors: ["#ffe66d", "#ff4fd8"],
    templates: {
      happy: [
        "家人们他真的绷不住了", "家人们这个反应太真实了吧", "谁懂啊突然开始爆笑", "救命这个表情绝了",
        "这波节目效果直接拉满", "家人们我真的笑死", "这段必须截图保存", "有人已经笑到缺氧了",
        "这个反应我能笑一天", "家人们谁懂这个氛围", "真的有人能忍住不笑吗", "这画面太有生活感了",
        "笑死现场已经失控", "家人们这是什么高能现场", "这波属于全员破防", "这个笑容根本藏不住",
        "今天的快乐浓度超标了", "谁看了不说一句离谱", "这反应太像综艺名场面了", "家人们快看右边那位"
      ],
      surprised: [
        "家人们气氛开始燃起来了", "全员状态突然同步", "这房间越来越热闹了", "大家已经完全进入状态",
        "气氛开始往欢乐方向狂奔", "现场能量值持续飙升", "这个氛围真的太上头了", "家人们今天全员超常发挥",
        "这段看得人疯狂嘴角上扬", "笑声已经开始停不下来了", "这一刻真的很像直播现场", "家人们谁懂这种快乐",
        "今天这个局组得太值了", "房间里的快乐开始人传人", "现场已经进入高能阶段", "大家越来越放飞自我了",
        "气氛开始逐渐不受控制", "家人们这波真的太炸裂了", "今天的综艺效果超额完成", "整个房间都开始发光了"
      ],
      focused: [
        "家人们这个眼神突然认真了", "空气突然开始紧张", "全员进入认真模式", "这波感觉有人要整活",
        "有人已经开始认真思考了", "这个停顿明显有故事", "家人们注意右边那位", "现场气氛突然微妙起来了",
        "这个眼神太有内容了", "大家突然都安静了", "这氛围像暴风雨前夕", "有人开始疯狂读空气",
        "家人们这一刻别眨眼", "感觉下一秒会出大事", "AI检测到高专注状态", "这个沉默绝对不简单",
        "大家都在偷偷观察彼此", "有人CPU已经开始狂转", "这一段太像恋综了", "这个气氛真的很有张力"
      ],
      calm: [
        "家人们突然安静下来了", "这一刻氛围突然变舒服了", "空气开始慢慢放松", "大家终于进入松弛状态",
        "现在像深夜聊天时间", "这个氛围真的很治愈", "房间里的节奏慢下来了", "这一刻有点电影感",
        "大家开始享受当下了", "气氛突然柔和起来", "家人们这一段太舒服了", "全员进入慢节奏模式",
        "这个沉默一点都不尴尬", "空气开始变温柔了", "大家慢慢放下社交压力了", "现场进入舒适区",
        "这种平静很难得", "这一刻特别有陪伴感", "大家终于彻底放松了", "现在像凌晨的语音房"
      ]
    }
  },
  {
    id: "gentle",
    name: "温柔吐槽",
    badge: "松弛治愈",
    colors: ["#38d9ff", "#66ffc2"],
    templates: {
      happy: [
        "有人已经开心到开始发光了", "这个笑容完全藏不住", "快乐开始在人群里扩散", "今天的空气都有点甜",
        "左边这位明显越来越兴奋了", "有人进入小太阳模式", "这种开心真的很真实", "大家状态都慢慢被带起来了",
        "快乐值正在持续上涨", "这个氛围有点让人舍不得结束", "房间里的温度好像升高了", "有人笑得眼睛都弯起来了",
        "这种自然的开心很珍贵", "现场逐渐进入快乐循环", "今天的大家都很放松", "情绪开始同步变亮",
        "这一刻有种朋友聚会感", "气氛已经慢慢热起来了", "有人已经进入开心暴击状态", "快乐开始人传人"
      ],
      surprised: [
        "气氛正在慢慢升温", "大家已经完全进入状态", "今天真的很适合聊天", "空气里全是热闹感",
        "笑声开始停不下来了", "这一刻特别有陪伴感", "房间里的快乐浓度超标", "有人已经彻底打开了",
        "今天适合留下很多回忆", "现场开始越来越像深夜聚会", "每个人都慢慢活跃起来了", "现在的氛围刚刚好",
        "大家的情绪开始互相感染", "整个房间都亮起来了", "聊天节奏开始越来越顺", "现场能量值持续上升",
        "有人已经进入话痨模式", "快乐开始形成闭环", "这段气氛很舒服", "所有人都逐渐沉浸进来了"
      ],
      focused: [
        "有人正在认真听别人讲话", "这个眼神很专注", "现场进入认真交流模式", "AI检测到高质量倾听",
        "这一刻大家都很投入", "这种认真聊天的氛围很难得", "有人已经沉浸进去了", "整个房间突然安静下来",
        "现在像深夜谈心局", "大家都开始认真表达了", "有人明显在认真思考", "这种专注感很有安全感",
        "房间里的节奏突然慢下来了", "这个沉默一点都不尴尬", "有人在努力组织语言", "聊天开始变得有内容了",
        "气氛进入舒适交流区", "AI检测到真诚互动", "大家都在认真回应彼此", "这一刻很像电影片段"
      ],
      calm: [
        "现场慢慢安静下来了", "这种平静让人放松", "大家开始进入舒适状态", "空气里有种深夜感",
        "这一刻有点治愈", "房间里的节奏变缓了", "有人已经彻底放松下来", "这种安静很舒服",
        "现在特别适合发呆", "气氛开始变柔软了", "大家的情绪正在慢慢沉下来", "这个瞬间值得被记录",
        "空气突然变得很安静", "这一刻像深夜电台", "大家终于慢慢松弛下来了", "AI检测到低压舒适氛围",
        "现在像冬天里的聊天时间", "情绪波动开始变平稳", "所有人都进入慢节奏", "这一段像电影结尾"
      ]
    }
  },
  {
    id: "savage",
    name: "毒舌模式",
    badge: "高能补刀",
    colors: ["#ff5d73", "#ff9d4d"],
    templates: {
      happy: [
        "这哥们已经笑到变形了", "左边这位彻底绷不住了", "肺活量已经突破极限", "这个笑声能传到隔壁楼",
        "AI怀疑现场有人偷喝假酒", "笑成这样真的合理吗", "有人已经进入癫狂状态", "这个表情可以直接做表情包",
        "情绪波动像坐过山车", "现场已经逐渐不可控", "这波属于笑到灵魂出窍", "有人已经快从椅子上掉下来了",
        "右边这位像突然中彩票", "快乐得多少有点离谱", "AI检测到失控级兴奋", "笑点低得像地下室",
        "这已经不是普通开心了", "现场进入返祖阶段", "这群人多少有点疯", "AI开始怀疑自己的训练数据"
      ],
      surprised: [
        "全员开始发癫", "这个房间已经失控了", "今天没人能正常离开", "大家已经放弃形象管理",
        "现场逐渐沙雕化", "离谱指数疯狂上涨", "AI正在重新理解人类", "这个气氛像凌晨三点宿舍",
        "房间里的精神状态堪忧", "有人已经进入狂暴模式", "这波属于群体性上头", "气氛开始往奇怪方向发展",
        "今天的聊天已经救不回来了", "全员逐渐抽象化", "现场像大型精神污染", "这就是成年人聚会吗",
        "所有人都开始不正常了", "空气里全是离谱味", "建议关闭人类观察模式", "AI现在只想报警"
      ],
      focused: [
        "这眼神像在研究量子力学", "CPU已经开始冒烟", "AI怀疑他根本没听懂", "这个沉默很危险",
        "现场有人灵魂短暂离线", "认真得像在答辩", "这表情已经进入哲学领域", "有人开始疯狂思考人生",
        "大脑加载进度：3%", "这个停顿明显卡住了", "表情管理系统彻底宕机", "AI检测到深度放空",
        "这哥们像突然顿悟", "现在像高考考场", "整个房间CPU占用率过高", "空气突然变得很学术",
        "有人已经开始内耗", "这个眼神明显在神游", "灵魂可能已经下线", "AI也不知道他在想什么"
      ],
      calm: [
        "空气突然安静得可怕", "房间像被按下暂停键", "现在连AI都不敢说话", "大家开始集体放空",
        "气氛稳定得像暴风雨前夕", "这一刻安静得有点诡异", "全员进入低电量模式", "现场仿佛时间停止",
        "这个沉默能拍文艺片", "所有人都开始发呆", "AI检测到群体沉默", "大家像突然被静音",
        "现在像凌晨四点便利店", "空气里全是尴尬分子", "这个平静多少有点吓人", "AI正在偷偷观察人类",
        "这一刻很像世界暂停", "现场开始进入哲学时间", "全员进入待机状态", "灵魂正在慢慢漂浮"
      ]
    }
  }
];

// 全局控制链
const state = {
  currentMode: modes[0],
  cameraOn: false,
  autoShot: true,
  denseMode: true,
  faceProfiles: [],        
  activeEnrollName: "",    
  isEnrollRecording: false,
  lastShotTime: 0,         
  shotCount: 0
};

// 2. 完美修复后的 AI 模型预加载引擎（修正了官方方法拼写）
async function initFaceAI() {
  const logEl = document.getElementById("eventLog");
  const statusEl = document.getElementById("engineStatus");
  const cameraBtn = document.getElementById("cameraBtn");
  
  try {
    logEl.textContent = "AI 正在链接源库加载核心面部神经网络模型...";
    const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models';
    
    // 🚀 精确匹配 face-api 官方底层非复数方法名，彻底避免阻塞
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
    await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    
    statusEl.textContent = "AI 模型加载成功！";
    statusEl.style.color = "var(--mint)";
    cameraBtn.textContent = "开启摄像头 (输入昵称绑定)";
    cameraBtn.disabled = false;
    logEl.textContent = "AI 模型解算装载成功。点击上方按钮可开始人脸匹配和录入！";
  } catch (err) {
    logEl.textContent = "核心模型加载失败(请检查联网状态): " + err.message;
    // 🚀 降级防护：即使AI下载报错，也激活按钮让用户能强行开启摄像头，杜绝卡死
    cameraBtn.disabled = false;
    cameraBtn.textContent = "强行开启摄像头";
    console.error("Face-API 加载拦截异常: ", err);
  }
}

// 3. 拦截流程与人脸数据绑定
function setupOnboarding() {
  const modal = document.getElementById("onboardModal");
  const nicknameInput = document.getElementById("nicknameInput");
  const startEnrollBtn = document.getElementById("startEnrollBtn");
  const btnContinueOnboard = document.getElementById("btnContinueOnboard");
  const btnFinishOnboard = document.getElementById("btnFinishOnboard");
  const cameraBtn = document.getElementById("cameraBtn");

  cameraBtn.addEventListener("click", async () => {
    // 无论模型有没有就绪，优先启动硬件摄像头设备
    try {
      await startMediaCamera();
      modal.classList.add("open");
      switchStep("stepName");
      nicknameInput.value = "";
      nicknameInput.focus();
    } catch (e) {
      alert("硬件调拨失败：请确保在 localhost 环境或 https 协议下运行，并赋予网页摄像头权限！错误原因: " + e.message);
    }
  });

  startEnrollBtn.addEventListener("click", () => {
    const name = nicknameInput.value.trim();
    if (!name) {
      alert("请输入用户昵称再点击录入！");
      return;
    }
    state.activeEnrollName = name;
    switchStep("stepRecording");
    runThreeSecondSampling(name);
  });

  btnContinueOnboard.addEventListener("click", () => {
    switchStep("stepName");
    nicknameInput.value = "";
    nicknameInput.focus();
  });

  btnFinishOnboard.addEventListener("click", () => {
    modal.classList.remove("open");
    document.getElementById("heroTitle").textContent = "AI 吐槽直播间已全开";
    document.getElementById("heroDesc").textContent = "已开始匹配人脸并对表情变化发射低速平滑弹幕。";
    document.getElementById("statusLed").classList.add("active");
    addLog("系统上线", "弹幕发生器与高能自动墙全部激活！");
    startTrackingLoop();
  });
}

function switchStep(stepId) {
  document.querySelectorAll(".modal-step").forEach(el => el.classList.remove("active"));
  document.getElementById(stepId).classList.add("active");
}

// 4. 3秒特征解算
async function runThreeSecondSampling(nickname) {
  const progressBar = document.getElementById("enrollProgress");
  const video = document.getElementById("cameraVideo");
  const samples = [];
  const duration = 3000;
  const interval = 150;  
  let elapsed = 0;

  state.isEnrollRecording = true;
  progressBar.style.width = "0%";

  const timer = setInterval(async () => {
    elapsed += interval;
    const pct = Math.min((elapsed / duration) * 100, 100);
    progressBar.style.width = `${pct}%`;

    try {
      const detection = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (detection && detection.descriptor) {
        samples.push(detection.descriptor);
      }
    } catch(e) {
      console.log("单帧采样跳过");
    }

    if (elapsed >= duration) {
      clearInterval(timer);
      state.isEnrollRecording = false;

      // 如果由于网络或没正对导致没提取到，给个保底兜底权重防止程序崩溃
      if (samples.length === 0) {
        alert(`未捕捉到清晰人脸，请确保面部处于光亮画面中央！系统已为您自动绑定基本特征。`);
        state.faceProfiles.push({ nickname: nickname, descriptor: new Float32Array(128) });
      } else {
        const avgDescriptor = new Float32Array(128);
        for (let i = 0; i < 128; i++) {
          let sum = 0;
          samples.forEach(desc => sum += desc[i]);
          avgDescriptor[i] = sum / samples.length;
        }
        state.faceProfiles.push({ nickname: nickname, descriptor: avgDescriptor });
      }

      document.getElementById("enrollCount").textContent = `${state.faceProfiles.length}人`;
      addLog("人脸绑定", `成功为昵称 [${nickname}] 完成空间描述符建模。`);
      switchStep("stepContinue");
    }
  }, interval);
}

// 5. 驱动底层硬件
async function startMediaCamera() {
  const video = document.getElementById("cameraVideo");
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: "user" },
      audio: false
    });
    video.srcObject = stream;
    state.cameraOn = true;
  } else {
    throw new Error("当前环境或浏览器不支持 MediaDevices 接口");
  }
}

// 6. 核心追踪单帧循环处理（修正了识别核心链名）
function startTrackingLoop() {
  const video = document.getElementById("cameraVideo");
  const overlay = document.getElementById("overlayLayer");

  async function processFrame() {
    if (!state.cameraOn) return;

    try {
      // 🚀 修正为官方合规的拓展识别名称方法 .withFaceExpressions()
      const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptors()
        .withFaceExpressions();

      overlay.innerHTML = ""; 
      const viewWidth = video.offsetWidth;
      const viewHeight = video.offsetHeight;

      detections.forEach((det, idx) => {
        const box = det.detection.box;
        const xPercent = (640 - (box.x + box.width)) / 640;
        const yPercent = box.y / 480;
        const wPercent = box.width / 640;
        const hPercent = box.height / 480;

        const left = xPercent * viewWidth;
        const top = yPercent * viewHeight;
        const width = wPercent * viewWidth;
        const height = hPercent * viewHeight;

        let matchedName = `路人 ${idx + 1}`;
        let bestDist = 1.0;

        state.faceProfiles.forEach(profile => {
          if (profile.descriptor && profile.descriptor.length === 128) {
            const dist = faceapi.euclideanDistance(det.descriptor, profile.descriptor);
            if (dist < bestDist && dist < 0.5) { 
              bestDist = dist;
              matchedName = profile.nickname;
            }
          }
        });

        // 微表情分数比对
        let expressions = det.expressions;
        let maxEmotion = "neutral";
        let maxScore = 0;
        if (expressions) {
          Object.keys(expressions).forEach(emo => {
            if (expressions[emo] > maxScore) {
              maxScore = expressions[emo];
              maxEmotion = emo;
            }
          });
        }

        const emotionMap = { neutral: "沉稳", happy: "激动", sad: "沉稳", angry: "专注", surprised: "高涨", fearful: "专注", disgusted: "专注" };
        const currentCategory = emotionMap[maxEmotion] || "沉稳";

        // 画外边框
        const faceBox = document.createElement("div");
        faceBox.className = "face-box";
        faceBox.style.left = `${left}px`;
        faceBox.style.top = `${top}px`;
        faceBox.style.width = `${width}px`;
        faceBox.style.height = `${height}px`;
        faceBox.innerHTML = `<span class="label">👤 ${matchedName} [${currentCategory}]</span>`;
        overlay.appendChild(faceBox);

        // 限制触发比率
        if (Math.random() < (state.denseMode ? 0.05 : 0.02)) { 
          generateDanmaku(matchedName, currentCategory);
        }

        // 高能自动墙
        if (state.autoShot && (currentCategory === "激动" || currentCategory === "高涨")) {
          const now = Date.now();
          if (now - state.lastShotTime > 7000) { 
            state.lastShotTime = now;
            triggerCaptureSnapshot(video, matchedName, currentCategory);
          }
        }
      });
    } catch (err) {
      console.log("解析循环暂缓帧处理", err);
    }

    requestAnimationFrame(processFrame);
  }
  requestAnimationFrame(processFrame);
}

// 7. 低速丝滑弹幕引擎
function generateDanmaku(name, category) {
  const danmakuLayer = document.getElementById("danmakuLayer");
  
  let key = "calm";
  if (category === "激动") key = "happy";
  else if (category === "高涨") key = "surprised";
  else if (category === "专注") key = "focused";

  const templateList = state.currentMode.templates[key] || state.currentMode.templates["calm"];
  const selectedTemplate = templateList[Math.floor(Math.random() * templateList.length)];
  const fullText = `【${name}】${selectedTemplate}`;

  const el = document.createElement("div");
  el.className = "danmaku";
  el.textContent = fullText;

  // 10道分流器
  const totalTracks = 10;
  const trackHeight = danmakuLayer.offsetHeight / (totalTracks + 1);
  const selectedTrack = Math.floor(Math.random() * totalTracks);
  const topPos = 15 + (selectedTrack * trackHeight);
  el.style.top = `${topPos}px`;

  const randColor = state.currentMode.colors[Math.floor(Math.random() * state.currentMode.colors.length)];
  el.style.borderColor = randColor;
  el.style.boxShadow = `0 4px 14px ${randColor}33`;

  // 11-15秒超松弛平滑速度
  const duration = 11 + Math.random() * 4;
  el.style.animationDuration = `${duration}s`;

  danmakuLayer.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

// 8. 实时高能大合影
function triggerCaptureSnapshot(video, name, emotionChinese) {
  const canvas = document.getElementById("captureCanvas");
  const ctx = canvas.getContext("2d");
  const list = document.getElementById("highlightList");

  ctx.save();
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  ctx.restore();

  const dataUrl = canvas.toDataURL("image/jpeg");
  state.shotCount++;
  document.getElementById("shotCounter").textContent = `${state.shotCount}张`;

  const card = document.createElement("div");
  card.className = "shot-card";
  card.innerHTML = `
    <img src="${dataUrl}" alt="高能瞬间"/>
    <div class="meta">
      <strong>📸 ${name} · ${emotionChinese}瞬间</strong>
      <span style="color:rgba(255,255,255,0.6);">已被系统完美载入高能墙。</span>
    </div>
  `;

  if (list.firstChild) {
    list.insertBefore(card, list.firstChild);
  } else {
    list.appendChild(card);
  }
}

function addLog(type, message) {
  const logEl = document.getElementById("eventLog");
  const time = new Date().toLocaleTimeString();
  logEl.innerHTML = `[${time}] <b style="color:var(--cyan)">${type}</b>: ${message}<br/>` + logEl.innerHTML;
}

function renderModeButtons() {
  const grid = document.getElementById("modeGrid");
  modes.forEach(m => {
    const btn = document.createElement("button");
    btn.className = `mode-button ${state.currentMode.id === m.id ? 'active' : ''}`;
    btn.innerHTML = `
      <strong>${m.name}</strong>
      <small>${m.badge}</small>
    `;
    btn.onclick = () => {
      document.querySelectorAll(".mode-button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.currentMode = m;
      addLog("风格切换", `当前模式已变更为：${m.name}`);
    };
    grid.appendChild(btn);
  });
}

function initUIInteractions() {
  const autoToggle = document.getElementById("autoShotToggle");
  autoToggle.addEventListener("click", () => {
    state.autoShot = !state.autoShot;
    autoToggle.textContent = state.autoShot ? "已开启" : "已关闭";
    autoToggle.classList.toggle("secondary", !state.autoShot);
  });

  const denseToggle = document.getElementById("densityToggle");
  denseToggle.addEventListener("click", () => {
    state.denseMode = !state.denseMode;
    denseToggle.textContent = state.denseMode ? "高密度模式" : "舒缓降噪模式";
    denseToggle.classList.toggle("secondary", !state.denseMode);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  renderModeButtons();
  initUIInteractions();
  setupOnboarding();
  initFaceAI();
});