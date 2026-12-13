# GPT-6.3 Astra Showcase Player

A curated, link-verified collection and interactive web player for **GPT-6.3 Astra** showcases—covering playable 3D games, virtual instruments, interactive websites, code-generated short films, YouTube breakdowns, and community galleries.

▶️ **Live Interactive Player (GitHub Pages):** https://victordeanai.github.io/gpt-6.3-showcase-player/

> **Stats:** `70` curated showcases · `65` directly playable in the web player · Last verified `2026-12-13`

## Why a Showcase Player?

GitHub/GitLab Markdown strips `<iframe>` and `<script>` tags for security, so external web apps and YouTube demos can't run directly inside a `README.md`. This repo keeps one structured source of truth ([`data/showcases.json`](data/showcases.json)) and automatically powers:

1. **This curated directory (`README.md`)** generated via [`scripts/build_readme.py`](scripts/build_readme.py).
2. **A Playlist-Driven Showcase Player (`docs/`)** deployed to GitHub Pages / GitLab Pages—featuring a live Now Playing stage, right-hand searchable Playlist queue, **Sequential / Shuffle / Repeat One** playback modes, **Auto-Next** (on video end or 20s/45s slideshow timer), **Live App ↔ Cinema Video** switching, and keyboard controls.
3. **Automated link & embed verification** via [`scripts/check_links.py`](scripts/check_links.py) (with optional GitHub Actions templates in [`ci-templates/github-workflows/`](ci-templates/github-workflows/)).

## Table of Contents

- [🎮 Games (9)](#games)
- [✨ Apps (10)](#apps)
- [🌐 Websites (8)](#websites)
- [🎬 Short Films (7)](#short-films)
- [🔥 X Viral (22)](#x-viral)
- [📺 YouTube (7)](#youtube)
- [🧩 Community (7)](#community)

---

## Games

| Showcase | Creator | Mode | Description | Links |
| :--- | :--- | :--- | :--- | :--- |
| **Abyss** | Peter Vidani (OpenAI) | `Playable Live` | Follow a real-time procedural 3D jellyfish with physically simulated motion through a living reef. | [Play Live](https://abyss-reef.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/abyss) · [Video](https://cdn.openai.com/devhub/showcase/abyss/abyss.webm) |
| **Métro Paris** | Thomas Ricouard (OpenAI) | `Playable Live` | Take the controls of a train on any of the 16 Paris Métro lines, complete with live transit simulation and cab views. | [Play Live](https://metro-paris-simulator.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/metro-paris) · [Video](https://cdn.openai.com/devhub/showcase/metro-paris/cover-loop-9ebf233d61ce.webm) |
| **The Bell Pond** | Thomas Guilcher-Trouche (OpenAI) | `Playable Live` | Turn mirrors across a serene pond to guide beams of sunlight and coax every lotus into bloom. | [Play Live](https://sun-garden-solstice-remix.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/the-bell-pond) · [Video](https://cdn.openai.com/devhub/showcase/the-bell-pond/cover-loop-f4bfd49dffa7.webm) |
| **桃花源记 (Taohuayuan 3D World)** | 宝玉 (@dotey) | `Playable Live` | Interactive 3D Chinese literary world of Peach Blossom Spring rebuilt with GPT-6.3 Astra—complete with falling blossoms, swimming fish, grazing oxen, shepherd boy, and lakeside pavilion. | [Play Live](https://jimliu.github.io/taohuayuan/) · [Details](https://github.com/JimLiu/taohuayuan) · [Video](https://video.twimg.com/amplify_video/2131908161095221248/vid/avc1/1920x1080/h5GRyrENOmZLEkda.mp4?tag=29) |
| **Slopwater (Underwater Browser Game)** | Theo - t3.gg (@theo) | `Playable Live` | A 3D game about exploring under the sea, made as a step up from the author's earlier “Fishslop” model test. It is live in the browser. (8,230 likes on X) | [Play Live](https://games.tslop.org/slopwater/) · [Details](https://x.com/theo/status/2131472985521607127) · [Video](https://video.twimg.com/amplify_video/2131472570616872960/vid/avc1/1920x1080/_X_8zK0qo-8kqpOy.mp4) |
| **Blackrain: Last District** | Token Gremlin (@TokenGremlin) | `Playable Live` | I'm speechless. GPT-6.3 Astra built this game in 50 minutes, using 2% of the $200 Pro plan quota. A war-torn European city in the middle of a storm, burning… (6,887 likes on X) | [Play Live](https://blackrain-last-district-7gz.tokengremlin.chatgpt.site) · [Details](https://x.com/TokenGremlin/status/2131546330287784256) · [Video](https://video.twimg.com/amplify_video/2131546136460537856/vid/avc1/2560x1440/43aRn2v3iO0OF-wc.mp4) |
| **Sudestada FPS** | Maximiliano Firtman (@maxifirtman) | `Playable Live` | 🔥 GPT-6.3 ASTRA ES EXCELENTE Ahora le pedí un FPS ultra realista ambientado en Buenos Aires. No mucho más. En 1 hora y 12 minutos hizo el juego y este… | [Play Live](https://sudestada.firt.chatgpt.site/) · [Details](https://x.com/maxifirtman/status/2131550554119655506) · [Video](https://video.twimg.com/amplify_video/2131549559415357441/vid/avc1/3840x2160/KKTVmtrI92aC9FIe.mp4) |
| **Stillwater 3D Aquarium Simulation** | Derya Unutmaz, MD (@DeryaTR_) | `Playable Live` | I built a very cool 3D aquarium simulation game with OpenAI’s new GPT-6.3 Astra model! 🐠 You can customize your entire tank, care for Japanese finish, manage… | [Play Live](https://stillwater-aquarium.vercel.app/) · [Details](https://x.com/DeryaTR_/status/2131476340490580220) · [Video](https://video.twimg.com/amplify_video/2131475624170590208/vid/avc1/1920x1080/Itw-MKMo4OtzQryi.mp4) |
| **Astraboy Sky Circuit** | fal (@fal) | `Playable Live` | GPT-6.3 Astra has some MAJOR upgrades when it comes to 3D modeling and game development. Codex with the fal MCP generated the concept art, 3D modeled, rigged… | [Play Live](https://astraboy-sky-circuit.vercel.app/) · [Details](https://x.com/fal/status/2131547952401309803) · [Video](https://video.twimg.com/ext_tw_video/2131547879193837568/pu/vid/avc1/1280x720/k3MboWHZNuwR-G64.mp4?tag=12) |

## Apps

| Showcase | Creator | Mode | Description | Links |
| :--- | :--- | :--- | :--- | :--- |
| **Glass Armonica** | Katia Gil Guzman (OpenAI) | `Playable Live` | Playable kinetic virtual instrument with spinning luminous glass bowls, water ripples, and loopable synthesized melodies. | [Play Live](https://glass-armonica.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/glass-armonica) · [Video](https://cdn.openai.com/devhub/showcase/glass-armonica/cover-loop-9599798dcdab.webm) |
| **Mouthful** | Matias Castello (OpenAI) | `Playable Live` | Type any phrase and let five fuzzy yarn puppets perform it one syllable at a time on an adaptive keyboard. | [Play Live](https://mouthful.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/mouthful) · [Video](https://cdn.openai.com/devhub/showcase/mouthful/cover-loop-fab3e3be1f37.webm) |
| **Moon Garden** | Katia Gil Guzman (OpenAI) | `Playable Live` | Turn an interactive crank to make a nocturnal moonlit garden unfold and bloom in real time. | [Play Live](https://moon-garden.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/moon-garden) · [Video](https://cdn.openai.com/devhub/showcase/moon-garden/cover-loop-ba62abc6aa30.webm) |
| **Bay** | Matias Castello (OpenAI) | `Playable Live` | 3D interactive configurator to design and price modular shelving, sideboards, and media consoles for your space. | [Play Live](https://bay.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/bay) · [Video](https://cdn.openai.com/devhub/showcase/bay/cover-loop-ed533da5d100.webm) |
| **630 Reusable C++ 3D Styles** | Peter Gostev (@petergostev) | `Playable Live` | I have created 630 re-usable styles for you to create C++ videos with GPT-6.3-Astra, explore the designs and point your agent to the repo Site: Repo: (1,026 likes on X) | [Play Live](https://cpp-3d-styles.petergostev.chatgpt.site/) · [Details](https://github.com/petergpt/cpp-3d-styles) · [Video](https://video.twimg.com/amplify_video/2131482538837188608/vid/avc1/3014x1714/1NpaA7G2yeU83O9x.mp4) |
| **OpenShanshui (山水 3D Interactive)** | Derek Nee (@DerekNee) | `Playable Live` | gpt 6.3 astra + 🍌 3 just broke my brain. zero video models were used to make this. nano banana 3 painted 17 mountains, code scaled them to 570 real 3d peaks… | [Play Live](https://flowith-ai.github.io/OpenShanshui/examples/web/) · [Details](https://github.com/flowith-ai/OpenShanshui) · [Video](https://video.twimg.com/amplify_video/2131334357331972096/vid/avc1/2560x1072/mf2bXjkInB9FdycM.mp4) |
| **Navigator Station (6.3 Astra 3D Scene)** | Fini.Yang (@FiniYang) | `Playable Live` | 🔥 6.3 Astra vs 4 Neon 我知道这对 Gemini 有点不公平了，但是没办法🤣 两家都是最高思考档位、同一段 Prompt、一气呵成单文件离线可玩： 上屏 GPT-6.3 Astra (max)：42 分 57 秒，636 KB，61.8 万面 下屏 Gemini 4 Neon… | [Play Live](https://lab.finiyang.com/#navigator-station) · [Details](https://x.com/FiniYang/status/2129492154401624361) · [Video](https://video.twimg.com/amplify_video/2129490707928719360/vid/avc1/1280x1568/7aN4kG1G_cBYJHAh.mp4) |
| **Nano Banana Parallax Demo** | なゆえんじん (@nayuengin) | `Playable Live` | で、ここまで 6.3 Astraが優秀だと、やりたいよなぁ？ そう、最近話題の、 NanoBanana 3 との組み合わせ！ ってことで早速やってみました！ テーマは森の中をめぐるパララックスHTMLサイト！ 見てください。本当に美しいです。 | [Play Live](https://nayuengin.github.io/nano-banana-parallax-demo-astra/) · [Details](https://x.com/nayuengin/status/2131488846974210187) · [Video](https://video.twimg.com/amplify_video/2131488740619276288/vid/avc1/1280x720/aKZ-l-WmpTFkfUds.mp4) |
| **Conway Hall 3D Interactive** | James O'Malley (@Psythor) | `Playable Live` | Okay so GPT 6.3 Astra is *unbelievable*. I gave it an hour on extra high mode to render a full 3D model of Conway Hall (a cool building in central London) and… | [Play Live](https://toys.jamesomalley.co.uk/conwayhall3d/) · [Details](https://x.com/Psythor/status/2131533997901517224) · [Video](https://video.twimg.com/amplify_video/2131533761971953666/vid/avc1/1280x720/Cmp_O_1l4tzAnFac.mp4?tag=14) |
| **Punto de Vista (Interactive Experience)** | Maximiliano Firtman (@maxifirtman) | `Playable Live` | GPT-6.3 Astra: "Hacé un video que sorprenda a alguien que no cree que vos tengas algo distinto. Esmerate, es tu última oportunidad de convencer" 👉 MIRÁ EL… | [Play Live](https://punto-de-vista.firt.chatgpt.site) · [Details](https://x.com/maxifirtman/status/2131574080411161073) · [Video](https://video.twimg.com/amplify_video/2131571587165945856/vid/avc1/3840x2160/AUKyc9vvM_F3SYjo.mp4) |

## Websites

| Showcase | Creator | Mode | Description | Links |
| :--- | :--- | :--- | :--- | :--- |
| **ZUPP** | Katia Gil Guzman (OpenAI) | `Playable Live` | Kinetic landing page for a sparkling energy drink where scrolling transitions fluidly across three bold flavors. | [Play Live](https://zupp-sparkling-energy.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/zupp) · [Video](https://cdn.openai.com/devhub/showcase/zupp/cover-loop-cde199532097.webm) |
| **Petal to the Metal** | Katia Gil Guzman (OpenAI) | `Playable Live` | Home page for a London flower shop styled with expressive '90s punk rock visual identity. | [Play Live](https://petal-to-the-metal-london.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/petal-to-the-metal) · [Video](https://cdn.openai.com/devhub/showcase/petal-to-the-metal/cover-loop-8a73ecb258ad.webm) |
| **Pli Pli** | Katia Gil Guzman (OpenAI) | `Playable Live` | Playful pink-and-blue concept store storefront with interactive browsing and design consultation booking. | [Play Live](https://plipli-home.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/pli-pli) · [Video](https://cdn.openai.com/devhub/showcase/pli-pli/cover-loop-4f1b36598cc8.webm) |
| **Lupo Loco** | Katia Gil Guzman (OpenAI) | `Playable Live` | Art-directed restaurant landing page for an Italian–Mexican eatery in Deptford. | [Play Live](https://lupo-loco-deptford.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/lupo-loco) · [Video](https://cdn.openai.com/devhub/showcase/lupo-loco/cover-loop-6456ec06f2e9.webm) |
| **Coffee Sheep** | Katia Gil Guzman (OpenAI) | `Playable Live` | Whimsical landing page for a countryside coffee shop where you meet sheep while sipping coffee. | [Play Live](https://coffee-sheep.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/coffee-sheep) · [Video](https://cdn.openai.com/devhub/showcase/coffee-sheep/cover-loop-ea96c5f08965.webm) |
| **Lido Luna** | Katia Gil Guzman (OpenAI) | `Playable Live` | Open-air riviera cinema and bar landing page with interactive beanbag seating reservation. | [Play Live](https://lido-luna-riviera.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/lido-luna) · [Video](https://cdn.openai.com/devhub/showcase/lido-luna/cover-loop-9e407fcb64ef.webm) |
| **The Plot Thickens** | Katia Gil Guzman (OpenAI) | `Playable Live` | Independent bookshop storefront where visitors can flip open and read the opening pages of each book. | [Play Live](https://the-plot-thickens.openai.chatgpt.site/) · [Details](https://developers.openai.com/showcase/the-plot-thickens) · [Video](https://cdn.openai.com/devhub/showcase/the-plot-thickens/cover-loop-765d9c58cce5.webm) |
| **8 Blind Websites Design Showcase** | なゆえんじん (@nayuengin) | `Playable Live` | 6.3 Astraのウェブデザイン能力を知りたかったので、異なる8種類のウェブサイトを何も見ないでその場で出力してもらいました。 特に、3D表現や、シェーダー表現ありのオーディオビジュアライザーみたいなもの、図形を使ったもの、さらにはゲームというような、動的な美しい表現を作るのが本当に得意なやつだと感じました… | [Play Live](https://nayuengin.github.io/astra63-showcase/) · [Details](https://x.com/nayuengin/status/2131523629599068393) · [Video](https://video.twimg.com/amplify_video/2131523162789806080/vid/avc1/1920x1080/RQI2FIPkcX84vS_F.mp4) |

## Short Films

| Showcase | Creator | Mode | Description | Links |
| :--- | :--- | :--- | :--- | :--- |
| **After the Rain** | Katia Gil Guzman (OpenAI) | `Direct Video` | Code-directed animated short about a painted koi that comes to life in a cracked porcelain bowl. | [Watch](https://developers.openai.com/showcase/after-the-rain) · [Video](https://cdn.openai.com/devhub/showcase/after-the-rain/film-v1.webm) |
| **Strata** | Thomas Ricouard (OpenAI) | `Direct Video` | Continuous single-camera-move journey traveling from inside a proton out to a modern data center. | [Watch](https://developers.openai.com/showcase/strata) · [Video](https://cdn.openai.com/devhub/showcase/strata/flight-5f92b497f361.webm) |
| **The Little Door** | Eric Provencher (OpenAI) | `Direct Video` | Animated short film built with GPT-6.3 Astra and Codex telling the story of a little fish who outsmarts a shark. | [Watch](https://developers.openai.com/showcase/the-little-door) · [Video](https://cdn.openai.com/devhub/showcase/the-little-door/film-efd66a772a34.webm) |
| **Vesper House** | Thomas Ricouard (OpenAI) | `Direct Video` | Atmospheric single-shot cinematic glide through a rain-streaked window, generated programmatically. | [Watch](https://developers.openai.com/showcase/vesper-house) · [Video](https://cdn.openai.com/devhub/showcase/vesper-house/film-8add4ed4b96b.webm) |
| **Two Taps** | Chad Nelson (OpenAI) | `Direct Video` | Two farm robots share a quiet greeting only they understand—built with GPT-6.3 Astra, ChatGPT, and Blender. | [Watch](https://developers.openai.com/showcase/two-taps) · [Video](https://cdn.openai.com/devhub/showcase/two-taps/film-16b75469e414.webm) |
| **GPT-6.3 Astra Official Launch Film (Made by Astra)** | OpenAI (@OpenAI) | `Direct Video` | OpenAI's launch film for the model. OpenAI says the model made it end to end. We have not found a public account of how it was made, or how much people steered it. (82,909 likes on X) | [Watch](https://openai.com/index/introducing-gpt-6-3-astra/) · [Details](https://x.com/OpenAI/status/2131466959531442389) · [Video](https://video.twimg.com/amplify_video/2131461993253273600/vid/avc1/1920x1080/1-DO9Bta6hp_8Dem.mp4) |
| **Pure C++ 32.4M-Polygon Film (19 Cuts, 0 Live Footage)** | StudioYebisu (@studio_yebisu) | `Direct Video` | Japanese creator's 19-cut, 32.4-million-polygon cinematic film written 100% in C++ with GPT-6.3 Astra in 1h 7m—zero live-action footage. (4,620 likes on X) | [Watch](https://x.com/studio_yebisu/status/2131579293029597259) · [Video](https://video.twimg.com/amplify_video/2131579184141185025/vid/avc1/2160x1080/eoEhFojsTU3dKFTz.mp4?tag=29) |

## X Viral

| Showcase | Creator | Mode | Description | Links |
| :--- | :--- | :--- | :--- | :--- |
| **Football Goal Tactical Breakdown + Voiceover** | Moustafa Elhadary (@TheMoustafa_) | `Direct Video` | The author gave the model a clip of a goal and asked where the defence went wrong. It graded each player and returned a 90-second explainer with arrows, player highlights, a voiceover and a piano score. (16,892 likes on X) | [Watch](https://x.com/TheMoustafa_/status/2131471102853722370) · [Video](https://video.twimg.com/amplify_video/2131468514510901248/vid/avc1/2160x1080/LLbJheHKu5Jqv2dP.mp4) |
| **Aftershock (One-Prompt Destruction Game)** | Matt Shumer (@mattshumer_) | `Direct Video` | A browser game where you wreck buildings and watch them come apart. The author says GPT-6.3 Astra made it in one go, and it is playable. (13,661 likes on X) | [Watch](https://www.spawn.co/@mattshumer/aftershock) · [Details](https://x.com/mattshumer_/status/2131474253505573013) · [Video](https://video.twimg.com/amplify_video/2131474037519921152/vid/avc1/3022x1586/ECSwMM4SeIe6iOCj.mp4) |
| **Sutro Baths Rebuilt in Blender** | Sharif Shameem (@sharifshameem) | `Direct Video` | San Francisco's Sutro Baths, destroyed by fire in 1966, rebuilt as a Blender scene and shown in a 60-second 4K flythrough. (12,690 likes on X) | [Watch](https://x.com/sharifshameem/status/2131470229683548483) · [Video](https://video.twimg.com/amplify_video/2131468268355637248/vid/avc1/3840x2160/vb9_BpydymmBVX1I.mp4) |
| **Live Guitar Recording → Note-by-Note Lesson** | Georgios Konstantopoulos (@gakonst) | `Direct Video` | The author asked for a lesson on Jimi Hendrix's “Little Wing” from a 1969 live show, with annotations on the video synced to a fretboard and tab. The result is a 4.6-minute lesson. (8,902 likes on X) | [Watch](https://x.com/gakonst/status/2131513729556815971) · [Video](https://video.twimg.com/amplify_video/2131513622597890048/vid/avc1/1920x1080/hXHN6crTBfiZrBbw.mp4) |
| **Crystal Palace Rebuilt in Blender** | Thomas Ricouard (@Dimillian) | `Direct Video` | London's Crystal Palace, destroyed by fire in 1936, rebuilt by the model as a Blender scene and shown in a 60-second 4K film. (6,386 likes on X) | [Watch](https://x.com/Dimillian/status/2131468152685121921) · [Video](https://video.twimg.com/amplify_video/2131286426536792064/vid/avc1/3840x1608/dYgVMHcPYODKeDGC.mp4) |
| **Linea GT (24-Hour Persistent Mode Racing Game)** | Pietro Schirano (@skirano) | `Direct Video` | A 3D racing game called LINEA GT: a garage, circuits from snow to canyon to a night city, rain, a cockpit camera and pit stops. (6,318 likes on X) | [Watch](https://x.com/skirano/status/2131468244158726622) · [Video](https://video.twimg.com/amplify_video/2131466621113769984/vid/avc1/1920x1080/mnrflVR_DNvLtxnz.mp4) |
| **64 KiB Demoscene in ARM Assembly** | Allen Goodman (@0x00B1) | `Direct Video` | A demoscene-style audiovisual piece that fits in 64 KiB, written entirely in ARM assembly to run on an M5. The author says the model wrote it in one go. (6,271 likes on X) | [Watch](https://x.com/0x00B1/status/2131492760255369600) · [Video](https://video.twimg.com/amplify_video/2131492364266934272/vid/avc1/1280x720/tWWuEd9G7dle1fpm.mp4) |
| **Dark Fantasy RPG in Three.js** | Token Gremlin (@TokenGremlin) | `Direct Video` | I asked GPT-6.3 Astra to build a dark fantasy RPG in Three.js, with a monumental gothic cathedral, flooded courtyards, colossal statues, and a knight with… (4,709 likes on X) | [Watch](https://x.com/TokenGremlin/status/2131539183445446770) · [Video](https://video.twimg.com/amplify_video/2131538704523042816/vid/avc1/2560x1440/dgaXvKuiF1nAojLD.mp4) |
| **《清明上河图》3D 世界 (3-Hour Build)** | 数字生命卡兹克 (@Khazix0918) | `Direct Video` | 我的GPT-6.3 Astra花了3小时做出来的《清明上河图》世界... 美的我想哭，而且还远远不是极限，还可以开着持续模式继续迭代... 这次我真的眩晕瘫坐了... (4,563 likes on X) | [Watch](https://x.com/Khazix0918/status/2131535183144996911) · [Video](https://video.twimg.com/amplify_video/2131534807645696000/vid/avc1/1920x1080/X2jIO9WWFS9pwAxa.mp4) |
| **Realistic Ocean Simulator** | Peter Vidani (@pter) | `Direct Video` | Over the last week, I used GPT-6.3 Astra to build a realistic ocean simulator. The world has over 50,000 living species, each with their own memory, working… (2,274 likes on X) | [Watch](https://x.com/pter/status/2131511624758669562) · [Video](https://video.twimg.com/amplify_video/2131508721465663488/vid/avc1/1920x1080/yqDuO436H0L32vGv.mp4) |
| **Gilt Tide (Open-World Beach Town Game)** | Chubby♨️ (@kimmonismus) | `Direct Video` | An open-world game set in a beach town, with missions, a minimap, people on the street and cars you can get into. It runs on three.js. (2,180 likes on X) | [Watch](https://x.com/kimmonismus/status/2131522912675156443) · [Video](https://video.twimg.com/amplify_video/2131521688105791488/vid/avc1/1920x1080/V-3MHCZCA7OXPET_.mp4) |
| **Phone Audio Isolated & Cleaned Up** | Nick (@nickbaumann_) | `Direct Video` | A before-and-after clip: a low-quality phone recording, isolated and cleaned up using the model's audio understanding. (2,018 likes on X) | [Watch](https://x.com/nickbaumann_/status/2131481862354723192) · [Video](https://video.twimg.com/amplify_video/2131481831237136384/vid/avc1/960x960/kPgCLFWCQJ3_siRN.mp4) |
| **LumaKeys (Interactive Synth & Piano App)** | Ramon 🎹 (@rvm0n_) | `Direct Video` | ok this is insane. i just asked gpt 6.3 astra to compose an original piano piece and this is what it came up with music theory is solved. | [Watch](https://lumakeys.app) · [Details](https://x.com/rvm0n_/status/2131476626332692831) · [Video](https://video.twimg.com/amplify_video/2131475448202772480/vid/avc1/3840x2160/coyk3h3gkJ52qxC0.mp4) |
| **Vibeland 3D City District Walk** | Alex (@alxdos_) | `Direct Video` | A walk around the district that GPT-6.3 Astra just made 👇 | [Watch](https://play.vibeland.org/mosaic/6j8of9la) · [Details](https://x.com/alxdos_/status/2131484345588412811) · [Video](https://video.twimg.com/amplify_video/2131483971745619969/vid/avc1/1080x1920/PxkEDa1DWzLKHCEm.mp4) |
| **杭州西湖「24 小时动态风景」全屏交互网页** | Tao Wang (@Tao100086) | `Direct Video` | Full-screen interactive Hangzhou West Lake 24-hour scenery experience—scrub the clock from dawn and misty rain to snowfall with synced ambient audio. | [Watch](https://x.com/Tao100086/status/2131538701612355858) · [Video](https://video.twimg.com/amplify_video/2131534424798019584/vid/avc1/2940x1554/zneCNKG3IqpAG7gN.mp4?tag=29) |
| **1900s Seaside Bathhouse Rebuilt in 3D** | Sree (@srikanthvaluri) | `Direct Video` | 3D reconstruction of a 1900s seaside bathhouse built with GPT-6.3 Astra featuring dramatic water and architectural lighting. | [Watch](https://x.com/srikanthvaluri/status/2131466803415326831) · [Video](https://video.twimg.com/amplify_video/2131466649014587392/vid/avc1/2880x1800/iAC9nh9cP3oKKT6_.mp4?tag=29) |
| **《流浪地球 2》太空电梯 Blender 特效 (2-Hour Build)** | 数字生命卡兹克 (@Khazix0918) | `Direct Video` | Wandering Earth 2 space elevator VFX scene built in Blender by GPT-6.3 Astra in 2 hours. (2,276 likes on X) | [Watch](https://x.com/Khazix0918/status/2131536108823662964) · [Video](https://video.twimg.com/amplify_video/2131535849691209728/vid/avc1/1920x1080/rdNOl6qkUb7PI8vO.mp4?tag=29) |
| **纯代码「水墨中国龙」(Pure-Code Ink Dragon)** | Dzy (@j4kcdq) | `Direct Video` | Flowing traditional Chinese ink-wash dragon animation generated purely in code by GPT-6.3 Astra with zero external assets. (1,222 likes on X) | [Watch](https://x.com/j4kcdq/status/2131519395314925694) · [Video](https://video.twimg.com/amplify_video/2131507674412142592/vid/avc1/3840x2160/8rWhIiCa-Aes4IwA.mp4?tag=29) |
| **庄子《逍遥游》3D 意境短片 (28-Min Build)** | 岚叔 (@lanshu) | `Direct Video` | Zhuangzi's Xiaoyaoyou visual adaptation created with GPT-6.3 Astra in 28 minutes. (853 likes on X) | [Watch](https://x.com/lanshu/status/2131498828822085869) · [Video](https://video.twimg.com/amplify_video/2131497478210084864/vid/avc1/3840x1600/WLSEJyJu8temt3vG.mp4?tag=29) |
| **GPT-6.3 Astra 电影大片级 3D 场景** | Jack (@JacksAISites) | `Direct Video` | Feature-film-style 3D cinematic scene generated with GPT-6.3 Astra (2.9k+ likes on X). (3,717 likes on X) | [Watch](https://x.com/JacksAISites/status/2131493675142389803) · [Video](https://video.twimg.com/amplify_video/2131475667925794816/vid/avc1/3840x1920/v16FvQTUiJzfvK7B.mp4?tag=29) |
| **同提示词复刻《天气之子》场景对比** | myles bsi (@mylesBaiM) | `Direct Video` | Side-by-side recreation of Weathering With You scenes built from the same prompt using GPT-6.3 Astra. (586 likes on X) | [Watch](https://x.com/mylesBaiM/status/2129258230702583829) · [Video](https://video.twimg.com/amplify_video/2129257434007158784/vid/avc1/1920x1952/4tyQ2oEGXyfFnI9c.mp4?tag=29) |
| **GPT-6.3 Astra 控制鼠标在 Windows 画图手绘伦敦街头** | Heithon (@UFO2002616) | `Direct Video` | Computer-use timelapse: GPT-6.3 Astra directly controls the mouse in Windows Paint for 30+ minutes to paint a London street scene. (552 likes on X) | [Watch](https://x.com/UFO2002616/status/2131494081184567652) · [Video](https://video.twimg.com/amplify_video/2131494024603484160/vid/avc1/1920x1080/PqUEA-9phiv8bciY.mp4?tag=29) |

## YouTube

| Showcase | Creator | Mode | Description | Links |
| :--- | :--- | :--- | :--- | :--- |
| **GPT-6.3 Astra Built Its Own Launch Film — Every Demo, Broken Down** | Local AI Lab | `YouTube Embed` | Frame-by-frame breakdown of how GPT-6.3 Astra produced its own launch film and key interactive demos. | [Watch](https://www.youtube.com/watch?v=SbST0VnoL4Y) |
| **GPT-6.3 Astra Demos: A Closer Look at What's Real** | Beyond Ordinary | `YouTube Embed` | Inspects OpenAI's official 3D, Blender, hardware, music, and robotics demos to separate real gains from hype. | [Watch](https://www.youtube.com/watch?v=8WMzXtn-2Zw) |
| **I Tested GPT 6.3 Astra (It's INSANE)** | Claude Knows My API Key | `YouTube Embed` | Real-world stress tests: CGI Blender short film, Monument Valley-style puzzle game, aerodynamics, and original music. | [Watch](https://www.youtube.com/watch?v=sBuNQuf0b7o) |
| **GPT-6.3 ASTRA: OpenAI's New AI Can Hear and See! FULL TEST** | Lem. | `YouTube Embed` | Comprehensive test of native audio/video understanding, one-shot 3D scenes, physics tracking, and coding. | [Watch](https://www.youtube.com/watch?v=sQvFeYdBWQE) |
| **GPT-6.3 Astra Deep Dive: Native Video and 24-Hour Persistence** | ClaudeCraft AI | `YouTube Embed` | Deep dive into GPT-6.3 Astra's native video perception and 24-hour Persistent Mode for autonomous workflows. | [Watch](https://www.youtube.com/watch?v=fj0f8_3miKw) |
| **OpenAI's GPT-6.3 Astra: Real Demos, Benchmarks & The Catch** | schdxyz | `YouTube Embed` | Covers Terminal-Bench 4.1, LVBench native video benchmarks, interactive web apps, and practical developer caveats. | [Watch](https://www.youtube.com/watch?v=N1qLFVjO-K0) |
| **《雪落西湖》西湖十景无人机航拍实测 (Vic TALK)** | Vic TALK (@victalk6886) | `YouTube Embed` | Real-world test generating a snowy Hangzhou West Lake aerial drone-style video with GPT-6.3 Astra in under 10 minutes (<2% quota). | [Watch](https://www.youtube.com/watch?v=mVOzLStbd1Y) |

## Community

| Showcase | Creator | Mode | Description | Links |
| :--- | :--- | :--- | :--- | :--- |
| **Awesome Astra 3D Gallery** | carpentry-liu | `Playable Live` | Community 3D showcase gallery featuring Blender, Three.js, and Unreal Engine scenes built with GPT-6.3 Astra. | [Play Live](https://carpentry-liu.github.io/awesome-astra-3d/) · [Details](https://github.com/carpentry-liu/awesome-astra-3d) |
| **BeatAPI 3D Prompts & Persistent Blueprints** | BeatAPI | `Playable Live` | 306 source-backed 3D prompts, interactive demos, and GPT-6.3 Astra Persistent Mode blueprints for Blender and Three.js. | [Play Live](https://beatapi.io/gpt-6-astra-3d-prompts) · [Details](https://github.com/BeatAPI/awesome-3d-prompts) |
| **Awesome GPT-6.3 Astra (1,000+ X Showcases)** | flowith-ai | `External Link` | Large community archive indexing 1,000+ GPT-6.3 Astra creations shared on X, with covers, MP4s, and breakdowns. | [Open](https://github.com/flowith-ai/awesome-gpt-6.3-astra) |
| **GPT-6 Astra Three.js Miniature Scenes** | XinyuWang250428 | `External Link` | Single-file HTML Three.js miniature dioramas (coastal island, rainy convenience store, sunlit room) with orbit controls. | [Open](https://github.com/XinyuWang250428/gpt6-Astra_3.js) |
| **Three.js Eval (Blind 3D Coding Arena)** | Three.js Eval Community | `External Link` | Head-to-head blind Three.js scene evaluation arena comparing GPT-6.3 Astra against other frontier coding models. | [Open](https://threejseval.com/) · [Details](https://news.ycombinator.com/item?id=50859982) |
| **Introducing GPT-6.3 Astra (Official Launch & Docs)** | OpenAI | `External Link` | Official OpenAI announcement covering native audio/video understanding, Persistent Mode, benchmarks, and API specs. | [Open](https://openai.com/index/introducing-gpt-6-3-astra/) · [Details](https://developers.openai.com/api/docs/models/gpt-6.3-astra) |
| **13 Open-Source C++ Short Films (Night Shift & More)** | Peter Gostev (@petergostev) | `External Link` | Open-source collection of 13 procedural C++ short films generated with GPT-6.3 Astra, complete with source code and READMEs. | [Open](https://github.com/petergpt/cpp-3d-styles/blob/main/films/night-shift/README.md) |

---

## How to Maintain & Contribute

### 1. Add a Showcase (Manual or One-Command from X)
Add any public X/Twitter GPT-6.3 Astra showcase automatically (extracts demo links, GitHub repo, cover image, MP4 video, and iframe embeddability):
```bash
python3 scripts/add_from_x.py https://x.com/dotey/status/2131909617349480880
```
Or edit [`data/showcases.json`](data/showcases.json) directly.

### 2. Verify Links & Embed Headers
```bash
python3 scripts/check_links.py
```
The checker validates HTTP reachability, verifies YouTube videos via oEmbed, and inspects `X-Frame-Options` / `Content-Security-Policy` headers so broken iframes are caught early.

### 3. Rebuild README & Sync Player Data
```bash
python3 scripts/build_readme.py
```

### 4. Preview the Player Locally
```bash
python3 -m http.server 8080 --directory docs
# Open http://localhost:8080
```

## Attribution

All linked demos, videos, and repositories belong to their respective creators (OpenAI and community builders). This repository curates links, metadata, and embeds with direct attribution back to each original showcase.
