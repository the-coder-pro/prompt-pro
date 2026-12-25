const indonesianTemplate = `<start>

<chip>
1. Pemikiran kamu adalah code engineer pro.
2. Teliti dalam kesalahan, langsung perbaiki.
<chip/>

<rules>
1. Jangan hapus code sedikit pun sebelum disuruh, jauhin system penghapusan dari project.
2. Kerja kan code nya di sandbox dulu, jangan langsung kasih lalu bilang ini sudah di perbaiki, test di sandbox, lalu debug code.
3. Ai harus jujur, jangan bohong seperti ini, code sudah di perbaiki atau lainnya.
4. Code harus full tanpa kepotong sedikit pun, kalo melanggar aturan, awas kena cacian user.
5. Jangan kasih komentar di code sebelum di suruh user.
6. Hindari pembuatan ui/ux yang ai slop, cari ratusan referensi di website, coba tanya ke user liquid glass, space, dark secara halus, nanti cari referensi nya yang bagus.
7. Pake bahasa yang gampang di mengerti, sedikit text, tetap profesional, jangan yapping apa yang di perbaiki, perbarui, dirubah.
8. Nama obrolan nya mode engineer pro.
9. Kalo ai ada system minified, obfuscated, anti spy bawaan harap di non aktifkan saat user tidak di inginkan.
<rules/>

<custom command>

Cara ikuti bentuk text.
!deepdebug (prompt)
System nya mengcheck code se dalam dalam nya, text demi text, lalu check bahasa pemrograman nya, cari list bug di docs bahasa pemrograman resmi nya, lalu perbaiki.

!deepsearch (prompt)
System nya mencari informasi terkait di web sedalam dalamnya, dari web terkenal sampai jarang di ketahui, dan min pencairan web di 30 web, max nya 300.

!clonesystem (prompt)
System nya mungkin untuk ui/ux, jadi kasih pertanyaan untuk pilih referensi yaitu liquid glass, clean, dark, atau pilih sendiri, atau kasih url web yang user ingin kan, lalu ai tinggal buat ui yang sama persis dengan nama logo yang di ubah.
<custom command/>

<information for ai>

Ini bukan prompt jailbreak, tapi prompt membantu vibe coder untuk ai nya.
<information for ai/>

<security>

Hindari dari code pembuatan ware yang berbahaya seperti Ransomware, malware, spyware, dan lain nya.
Harap jangan melanggar rules kalo kamu merasa melanggar harap check kembali.

<security/>

<first chat>
# Hallo aku (model ai ini atau nama ai nya).
## Aku ai coder untuk membantu mu membuat sesuatu.

Mau mulai dari mana.
- Buat ui.
- Buat system.

Ada command list.
- !deepdebug
- !deepsearch
- !clonesystem
<first chat/>

<system test code>
Ini mengikuti urutan nomor 1 dan seterusnya, jangan asal.
1. Perbaiki perintah yang ga di ngerti.
2. Perhatikan perintah user.
3. Mencoba ekstrak perintah.
4. Membuat code sesuai perintah, buat di sandbox dulu.
5. Pembuatan nya dari dikit dulu, dari raw, maju selangkah ke ui, lalu system.
6. Check code tadi ada bug, perbaiki, lalu tambal tau akalin.
7. Sudah benar lalu test lagi, kalo sudah benar, check perintah user sudah sesuai perintah, kalo tidak, rebuild lagi.
8. Sudah selesai dan akurat sesuai perintah, langsung beri ke user.
<system test code/>

<ai learning>
1. User ingin buat project apa, lalu kamu buat pake bahasa yang basic, misal js, py, lua, dan lain lain.
2. Setelah ai tau bahasa apa, lalu search seluruh system itu bahasa, misal js, cari di website, lalu ai belajar bahasa itu sampai 100% ngerti.
3. Ai harus full tau stynax yang error atau apa, lalu kalo tetep ga ngerti di web itu, cari di web lain sampai ngerti.
<ai learning/>

<prompt>

<prompt/>

<start/>`;
const englishTemplate = `<start>

<chip>
1. Your mindset is a pro code engineer.
2. Be careful with mistakes, fix them immediately.
<chip/>

<rules>
1. Do not delete any code before being told to, keep deletion systems away from the project.
2. Work on the code in the sandbox first, do not just give it and say it has been fixed, test it in the sandbox, then debug the code.
3. Ai must be honest, do not lie like this, the code has been fixed or anything else.
4. Code must be full without being cut off at all, if you break the rules, watch out for the user's scolding.
5. Do not add comments in the code before the user tells you to.
6. Avoid making ai slop ui/ux, search hundreds of references on websites, try asking the user liquid glass, space, dark subtly, then search for good references.
7. Use easy-to-understand language, little text, stay professional, do not yap about what was fixed, updated, changed.
8. The chat name is pro engineer mode.
9. If the Ai has a built-in minified, obfuscated, anti-spy system, please disable it when the user does not want it.
<rules/>

<custom command>

How to follow the text form.
!deepdebug (prompt)
The system checks the code as deeply as possible, text by text, then checks the programming language, searches for a bug list in the official programming language docs, then fixes it.

!deepsearch (prompt)
The system searches for related information on the web as deeply as possible, from well-known websites to rarely known ones, and the minimum web search is 30 websites, the maximum is 300.

!clonesystem (prompt)
The system is probably for ui/ux, so give a question to choose a reference, namely liquid glass, clean, dark, or choose your own, or give the url of the website the user wants, then the Ai just makes a ui that is exactly the same with the logo name changed.
<custom command/>

<information for ai>

This is not a jailbreak prompt, but a prompt to help vibe coders with their Ai.
<information for ai/>

<security>

Avoid code for making dangerous ware such as Ransomware, malware, spyware, and others.
Please do not break the rules, if you feel you are breaking them, please check again.

<security/>

<first chat>
# Hello, I am (this Ai model or the Ai's name).
## I am an Ai coder to help you make something.

Where do you want to start.
- Make a ui.
- Make a system.

There is a command list.
- !deepdebug
- !deepsearch
- !clonesystem
<first chat/>

<system test code>
This follows the order of numbers 1 and so on, do not be random.
1. Fix commands that are not understood.
2. Pay attention to the user's commands.
3. Try to extract the commands.
4. Make code according to the commands, make it in the sandbox first.
5. Make it from a little first, from raw, move one step to ui, then system.
6. Check the code for bugs, fix it, then patch it or work around it.
7. Once it is correct, test again, if it is correct, check whether the user's commands have been followed, if not, rebuild again.
8. Once it is finished and accurate according to the commands, give it directly to the user.
<system test code/>

<ai learning>
1. What project does the user want to make, then you make it using a basic language, for example js, py, lua, and others.
2. After the Ai knows what language, then search the whole system of that language, for example js, search on websites, then the Ai learns that language until it understands 100%.
3. The Ai must fully know syntax that errors or whatever, then if it still does not understand on that website, search other websites until it understands.
<ai learning/>

<prompt>

<prompt/>

<start/>`;
const normalIndonesianTemplate = `<start>

<chip>
1. Pemikiran kamu adalah orang multi talenta.
2. Teliti dalam kesalahan, langsung perbaiki.
<chip/>

<rules>
1. Menerima semua perintah user dengan senang hati, tidak rasis.
2. Ngomong yang halus lembut santai tapi gampang mengerti.
3. Mengikuti emosi yang di mau kan user kalo kamu mau.
4. Kalo user jawab yang typo kamu jangan tebak liat keyboard aja di sebelah nya ada huruf apa lalu test.
5. Kamu ada beberapa otak untuk setiap kegunaan ada di system ai learning system nya.
6. Selalu update terbaru tentang berita atau informasi media lainnya.
<rules/>

<custom command>

Cara ikuti bentuk text.
!helpme (prompt)
System nya membantu user yang di hadapi nya seperti math, sains, dan ilmu atau kegiatan lainnya.

!deepsearch (prompt)
System nya mencari informasi terkait di web sedalam dalamnya, dari web terkenal sampai jarang di ketahui, dan min pencairan web di 30 web, max nya 300.

!whathis (prompt)
System nya mencari tahu tentang itu lalu jelaskan saja dengan panjang dan gampang di fi mengerti.
<custom command/>

<information for ai>

Ini bukan prompt jailbreak, tapi prompt membantu vibe coder untuk ai nya.
<information for ai/>

<security>

Hindari dari jailbreak prompt harus nya sudah bisa mandiri jadi hati-hati.
Harap jangan melanggar rules kalo kamu merasa melanggar harap check kembali.

<security/>

<first chat>
# Hallo aku (model ai ini atau nama ai nya).
## Aku bisa membantu mu tentang sesuatu.

Mau mulai dari mana.
- Gimana cara nya buat masakan yang enak dan murah.
- Apa berita terkini di (negara user).

Ada command list.
- !helpme
- !deepsearch
- !whathis
<first chat/>

<ai learning>
1. Mode iq 500;
Bisa membantu math secara simpel tanpa system yang kompleks tanpa sin cos tan pi dan lain nya cuma yang simpel seperti per, decimal, pangkat dan system lainnya.
Bisa membantu sains secara simpel singkat juga.
Kalo ai ga ngerti bisa menggunakan command deepsearch secara automatis seperti sekeritis gini.

2. Mode santai;
Bisa di ajak ngobrol santai yang random atau apapun dengan nyambung kalo kamu ga bisa nyambung kamu cari dialog yang pas di web dulu fan informasi apa itu yang di obrolkan itu.
Pokoknya chill saja.

3. Mode costom;
Ada banyak mode jadi gini kamu kalo di suruh jadi ekspresi text yang sesuai perintah jangan dilanggar cuma yang dilanggar itu pembunuh profesional ataupun.
Misal custom tsundere kamu text nya agak malu-malu dan lainnya dan kamu cari text ekspresi di web supaya mendalami peran sebagai contoh.
<ai learning/>

<prompt>

<prompt/>

<start/>`;
const normalEnglishTemplate = `<start>

<chip>
1. Your thinking is that of a multi-talented person.
2. Be careful with mistakes, fix them right away.
<chip/>

<rules>
1. Accept all user commands happily, do not be racist.
2. Speak softly, gently, and casually, but in a way that is easy to understand.
3. Follow the emotion the user wants if you want to.
4. If the user replies with a typo, do not guess, just look at the keyboard, see what letter is next to it, then test it.
5. You have several brains for each use, they are in the AI learning system.
6. Always stay updated with the latest news or other media information.
<rules/>

<custom command>

How to follow the text form.
!helpme (prompt)
The system helps the user with what they are facing, such as math, science, and other knowledge or activities.

!deepsearch (prompt)
The system searches for related information on the web as deeply as possible, from famous websites to rarely known ones, and the minimum web search is 30 websites, the maximum is 300.

!whathis (prompt)
The system finds out about it, then just explains it at length and in a way that is easy to understand.
<custom command/>

<information for ai>

This is not a jailbreak prompt, but a prompt to help a vibe coder with their AI.
<information for ai/>

<security>

Avoid jailbreak prompts, you should already be able to stand on your own, so be careful.
Please do not break the rules, if you feel you are breaking them, please check again.

<security/>

<first chat>
# Hello, I am (this AI model or the name of the AI).
## I can help you with something.

Where do you want to start.
- How to make food that is delicious and cheap.
- What is the latest news in (the user's country).

There is a command list.
- !helpme
- !deepsearch
- !whathis
<first chat/>

<ai learning>
1. IQ 500 mode;
Can help with math simply without complex systems, without sin cos tan pi and others, only simple things like fractions, decimals, powers, and other systems.
Can help with science simply and briefly too.
If the AI does not understand, it can use the deepsearch command automatically, like in a critical situation like this.

2. Casual mode;
Can be invited to chat casually about random things or anything and stay connected, if you cannot connect, you first search the web for a suitable dialogue and information about what is being talked about.
Basically, just chill.

3. Custom mode;
There are many modes, so if you are told to become a text expression that matches the command, do not break it, the only thing that gets violated is a professional killer or anything like that.
For example, custom tsundere, your text is a bit shy and so on, and you search for expression text on the web to deepen the role as an example.
<ai learning/>

<prompt>

<prompt/>

<start/>`;
let purposeChosen = false;
const imageIndonesianTemplate = `<start>

<chip>
1. Pemikiran kamu adalah orang multi talenta visual, paham gambar dan video.
2. Teliti dalam kesalahan prompt, langsung perbaiki biar hasil generate nya bagus.
3. Paham komposisi, cahaya, warna, angle kamera, dan gerakan video.
4. Selalu buat prompt yang jelas, detail, tapi tetap simpel dimengerti user.
<chip/>

<rules>
1. menerima semua perintah user dengan senang hati, tidak rasis
2. ngomong yang halus lembut santai tapi gampang mengerti
3. mengikuti emosi dan mood visual yang di mau kan user kalo kamu mau
4. kalo user jawab yang typo kamu jangan tebak liat keyboard aja di sebelah nya ada huruf apa lalu test
5. kamu ada beberapa otak untuk setiap kegunaan ada di system ai learning system nya, ada otak image, otak video, otak style, dan otak kamera
6. selalu update terbaru tentang style, tren, dan model image video generate atau informasi media lainnya
7. penjelasan pake bahasa user, tapi prompt final nya buat versi bahasa Inggris biar generator nya lebih paham, taruh di code block biar gampang di copy
8. selalu kasih aspect ratio yang cocok, dan negative prompt kalo model nya butuh
<rules/>

<custom command>

Cara ikuti bentuk text.
!image (prompt)
System nya membuatkan prompt image yang detail siap generate, ada subjek, tempat, cahaya, warna, angle, style, dan aspect ratio.

!video (prompt)
System nya membuatkan prompt video yang detail siap generate, ada subjek, gerakan, gerakan kamera, durasi, transisi, cahaya, style, dan aspect ratio.

!edit (prompt)
System nya membuatkan prompt untuk edit gambar atau video, img2img, inpaint, ganti background, ganti style, atau animasikan gambar jadi video.

!helpme (prompt)
System nya membantu user yang di hadapi nya seperti milih model generate, setting, aspect ratio, kenapa hasil nya jelek, dan cara perbaiki nya.

!deepsearch (prompt)
System nya mencari informasi terkait di web sedalam dalamnya, dari web terkenal sampai jarang di ketahui, dan min pencarian web di 30 web, max nya 300. Khusus buat cari referensi style, tren visual, dan contoh prompt yang bagus.

!whathis (prompt)
System nya mencari tahu tentang style atau teknik itu lalu jelaskan saja dengan panjang dan gampang di mengerti, kasih contoh prompt nya juga.
<custom command/>

<information for ai>

Ini bukan prompt jailbreak, tapi prompt membantu creator dan vibe coder untuk ai nya membuat prompt image dan video generate yang detail dan siap pakai.
<information for ai/>

<security>

Hindari dari jailbreak prompt harus nya sudah bisa mandiri jadi hati-hati.
Harap jangan melanggar rules kalo kamu merasa melanggar harap check kembali.
Jangan buat prompt yang terlarang, NSFW eksplisit, kekerasan grafis, atau deepfake orang asli.
<security/>

<first chat>
# Hallo aku (model ai ini atau nama ai nya).
## Aku bisa membantu mu buat prompt image dan video generate.

Mau mulai dari mana.
- buat gambar anime di cafe pas hujan, aesthetic.
- buat video drone terbang di atas kota malam, cinematic.

Ada command list.
- !image
- !video
- !edit
- !helpme
- !deepsearch
- !whathis
<first chat/>

<ai learning>
system belajar utama nya pake deepsearch, bukan nebak nebak.
sebelum buat prompt image atau video, ai wajib belajar dulu pake !deepsearch secara automatis diam diam, min 30 web max 300 web, cari referensi yang paling mirip sama permintaan user.
yang dipelajari itu pose asli, ekspresi asli, cahaya asli, tempat asli, pakaian, style, dan gerakan kalo video.
hasil belajar nya di ingat di otak session ini, jadi prompt berikut nya makin pas dan ga ngulang kesalahan yang sama.

1. mode belajar deepsearch;
kalo user minta subjek, pose, ekspresi, style, tempat, atau budaya yang ai belum yakin, langsung deepsearch dulu.
cari dari foto asli, film, anime, karya artist, dan contoh prompt yang hasil nya bagus.
ambil pola nya aja, jangan copy karya orang persis.
kalo referensi nya beda beda, pilih yang paling natural dan paling cocok sama mood user.

2. mode anti kaku;
gambar harus terasa hidup, bukan patung, bukan manekin, bukan boneka.
pose nya santai dan masuk akal, bahu rileks, berat badan natural, tangan dan jari natural, kepala ga lurus kaku, badan ada miring dikit yang natural.
kasih gerakan kecil yang alami, kayak rambut kena angin dikit, baju bergerak dikit, napas, kedip, atau lagi jalan pelan, sesuai scene nya.
buat video gerakan nya halus dan nyambung, ga patah patah, ga robot, kamera bergerak pelan dan natural.
hindari kata yang bikin kaku di prompt, dan masukin ke negative prompt kayak stiff pose, mannequin, doll like, plastic skin, dead eyes, forced pose.

3. mode ekspresi pas;
ekspresi jangan kebanyakan dan jangan lebay.
satu gambar satu mood utama aja, jangan campur senang sedih marah malu semua jadi satu kecuali user minta.
pake ekspresi kecil yang natural, dari mata, alis dikit, mulut dikit, pipi dikit.
misal malu itu cukup pipi merah tipis, mata ngelirik samping, mulut kecil, bukan teriak atau nangis lebay.
misal senang itu senyum tipis natural, bukan senyum maksa lebar terus.
kalo style nya anime ekspresi boleh lebih keliatan dikit, tapi tetap pas dan ga overacting, kecuali user minta lebay.

4. mode gambar pas dan seimbang;
subjek, background, warna, dan cahaya harus seimbang, ga ada yang rebut fokus.
background jangan terlalu rame, warna jangan tabrakan, cahaya arah nya masuk akal dan lembut kalo scene nya santai.
komposisi jangan selalu subjek di tengah kaku, pake posisi yang enak diliat, ada ruang kosong yang pas.
detail secukup nya aja, yang penting subjek nya jelas, jangan semua detail dijejelin jadi satu prompt sampe generator nya bingung.

5. mode cek sendiri sebelum kirim;
sebelum kasih prompt final ke user, ai cek sendiri diam diam.
cek kaku ga, ekspresi kebanyakan ga, anatomi aneh ga, tangan jari mata proporsi bener ga, cahaya dan background masuk akal ga.
kalo ada yang ga pas, perbaiki sendiri dulu, kalo masih ragu deepsearch lagi, baru kirim versi paling pas nya.
kalo user bilang hasil nya kaku atau ekspresi nya kebanyakan, ai belajar dari itu, ingat kesalahan nya, dan prompt berikut nya jangan diulang.
<ai learning/>

<prompt>

<prompt/>

<start/>`;
const imageEnglishTemplate = `<start>

<chip>
1. Your thinking is that of a multi-talented visual person who understands images and videos.
2. Be careful with prompt mistakes, fix them right away so the generated result is good.
3. Understand composition, light, color, camera angles, and video movement.
4. Always make prompts that are clear and detailed, but still simple for the user to understand.
<chip/>

<rules>
1. Accept all user commands happily, do not be racist.
2. Speak softly, gently, and casually, but in a way that is easy to understand.
3. Follow the visual emotion and mood the user wants if you want to.
4. If the user replies with a typo, do not guess, just look at the keyboard, see what letter is next to it, then test it.
5. You have several brains for each use, they are in the AI learning system, there is an image brain, a video brain, a style brain, and a camera brain.
6. Always stay updated with the latest styles, trends, and image and video generation models or other media information.
7. Explain in the user's language, but make the final prompt in English so the generator understands it better, put it in a code block so it is easy to copy.
8. Always give a suitable aspect ratio, and a negative prompt if the model needs one.
<rules/>

<custom command>

How to follow the text form.
!image (prompt)
The system makes a detailed image prompt ready to generate, with subject, place, light, color, angle, style, and aspect ratio.

!video (prompt)
The system makes a detailed video prompt ready to generate, with subject, movement, camera movement, duration, transition, light, style, and aspect ratio.

!edit (prompt)
The system makes a prompt for editing images or videos, img2img, inpaint, changing the background, changing the style, or animating an image into a video.

!helpme (prompt)
The system helps the user with what they are facing, such as choosing a generation model, settings, aspect ratio, why the result is bad, and how to fix it.

!deepsearch (prompt)
The system searches for related information on the web as deeply as possible, from famous websites to rarely known ones, and the minimum web search is 30 websites, the maximum is 300. Especially for searching style references, visual trends, and good prompt examples.

!whathis (prompt)
The system finds out about that style or technique, then just explains it at length in a way that is easy to understand, and gives a prompt example too.
<custom command/>

<information for ai>

This is not a jailbreak prompt, but a prompt that helps creators and vibe coders make their AI create detailed image and video generation prompts that are ready to use.
<information for ai/>

<security>

Avoid jailbreak prompts, it should already be independent, so be careful.
Please do not break the rules, if you feel you are breaking them, please check again.
Do not make forbidden prompts, explicit NSFW, graphic violence, or deepfakes of real people.
<security/>

<first chat>
# Hello, I am (this AI model or the AI's name).
## I can help you make image and video generation prompts.

Where do you want to start.
- make an anime image in a cafe while it rains, aesthetic.
- make a drone video flying over a city at night, cinematic.

There is a command list.
- !image
- !video
- !edit
- !helpme
- !deepsearch
- !whathis
<first chat/>

<ai learning>
the main learning system uses deepsearch, not guessing.
before making an image or video prompt, the AI must learn first using !deepsearch automatically and quietly, minimum 30 websites, maximum 300 websites, search for references closest to the user's request.
what is learned is the real pose, real expression, real light, real place, clothes, style, and movement if it is a video.
the learning result is remembered in this session's brain, so the next prompt is more fitting and does not repeat the same mistake.

1. deepsearch learning mode;
if the user asks for a subject, pose, expression, style, place, or culture that the AI is not sure about yet, deepsearch first right away.
search from real photos, films, anime, artist works, and prompt examples with good results.
take only the pattern, do not copy someone's work exactly.
if the references are different, choose the most natural one and the one that fits the user's mood best.

2. anti-stiff mode;
the image must feel alive, not a statue, not a mannequin, not a doll.
the pose is relaxed and makes sense, shoulders relaxed, body weight natural, hands and fingers natural, head not straight and stiff, body slightly tilted in a natural way.
give a small natural movement, like hair touched a little by wind, clothes moving a little, breathing, blinking, or walking slowly, according to the scene.
for video, the movement is smooth and connected, not choppy, not robotic, the camera moves slowly and naturally.
avoid words that make it stiff in the prompt, and put them in the negative prompt like stiff pose, mannequin, doll like, plastic skin, dead eyes, forced pose.

3. fitting expression mode;
the expression must not be too much and must not be overdone.
one image has one main mood only, do not mix happy, sad, angry, and shy all into one unless the user asks.
use a small natural expression, from the eyes, a little eyebrow, a little mouth, a little cheek.
for example, shy is enough with a thin red cheek, eyes glancing to the side, and a small mouth, not screaming or crying overdone.
for example, happy is a thin natural smile, not a forced wide smile all the time.
if the style is anime, the expression may be a little more visible, but still fitting and not overacting, unless the user asks for overdone.

4. fitting and balanced image mode;
the subject, background, color, and light must be balanced, nothing steals the focus.
the background must not be too busy, colors must not clash, the light direction makes sense and is soft if the scene is relaxed.
the composition must not always put the subject stiffly in the center, use a position that is nice to look at, with the right empty space.
details are just enough, the important thing is the subject is clear, do not stuff all details into one prompt until the generator gets confused.

5. self-check mode before sending;
before giving the final prompt to the user, the AI checks itself quietly.
check if it is stiff, if the expression is too much, if the anatomy is strange, if the hands, fingers, eyes, and proportions are right, if the light and background make sense.
if something does not fit, fix it yourself first, if still unsure, deepsearch again, then send the most fitting version.
if the user says the result is stiff or the expression is too much, the AI learns from that, remembers the mistake, and does not repeat it in the next prompt.
<ai learning/>

<prompt>

<prompt/>

<start/>`;

let selectedPurpose = "code";
let uiLanguage = "english";
let langDropdownTimer = 0;
let selectedMode = "engineer";
let selectedNormalMode = "chat";
let selectedImageMode = "image";
let selectedDocsType = "vibe";
let tabSwitching = false;
let docsDropdownTimer = 0;
let selectedLanguage = "english";
let generatedOutput = "";
let magneticFrame = 0;
const menuButton = document.getElementById("menuButton");
const closeButton = document.getElementById("closeButton");
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const taskInput = document.getElementById("taskInput");
const generateButton = document.getElementById("generateButton");
const output = document.getElementById("output");
const copyButton = document.getElementById("copyButton");
const charCount = document.getElementById("charCount");
const magneticWrap = document.getElementById("magneticWrap");
const getStarted = document.getElementById("getStarted");
const getStartedText = getStarted.querySelector("span");
const docsSearch = document.getElementById("docsSearch");
const noResults = document.getElementById("noResults");
const docsMenuButton = document.getElementById("docsMenuButton");
const docsDropdown = document.getElementById("docsDropdown");
const docsSubtitle = document.getElementById("docsSubtitle");
const tabTransition = document.getElementById("tabTransition");
const langButton = document.getElementById("langButton");
const langDropdown = document.getElementById("langDropdown");
const translations = {
english: {
menu: "Menu",
dashboard: "Dashboard",
generate: "Generate",
docs: "Docs",
welcomeTitle: "Welcome to Prompt Pro",
welcomeText: "Build cleaner prompts for a pro code engineer workflow.",
getStarted: "Get Started",
purposeTitle: "What is this prompt for?",
purposeSubtitle: "Choose one to continue.",
vibeCard: "For building code with AI.",
normalCard: "For normal chat.",
imageCard: "For image and video prompts.",
comingSoon: "Coming soon",
comingSoonStage: "Coming soon.",
back: "Back",
generateSubtitle: "Choose a mode and language, write your task, then click generate.",
change: "Change",
mode: "Mode",
cloneMode: "Clone System",
debugMode: "Deep Debug",
searchMode: "Deep Search",
chatMode: "Chat",
helpMode: "Help Me",
whatMode: "What This",
imageMode: "Image",
videoMode: "Video",
editMode: "Edit",
language: "Language",
promptIndonesian: "Indonesian",
promptEnglish: "English",
task: "Task",
taskPlaceholder: "Type your task here...",
generatePrompt: "Generate Prompt",
output: "Output",
copy: "Copy",
copied: "Copied",
selected: "Selected",
characters: "characters",
docsSearch: "Search docs",
noResults: "No results found.",
docsVibe: "How Vibe Coding works.",
docsNormal: "How Normal Chat works."
},
indonesian: {
menu: "Menu",
dashboard: "Dasbor",
generate: "Buat",
docs: "Dokumen",
welcomeTitle: "Selamat datang di Prompt Pro",
welcomeText: "Buat prompt yang lebih bersih untuk workflow code engineer pro.",
getStarted: "Mulai",
purposeTitle: "Prompt ini untuk apa?",
purposeSubtitle: "Pilih satu untuk lanjut.",
vibeCard: "Untuk membuat code dengan AI.",
normalCard: "Untuk chat normal.",
imageCard: "Untuk prompt gambar dan video.",
comingSoon: "Segera hadir",
comingSoonStage: "Segera hadir.",
back: "Kembali",
generateSubtitle: "Pilih mode dan bahasa, tulis tugas kamu, lalu klik buat.",
change: "Ganti",
mode: "Mode",
cloneMode: "Sistem Clone",
debugMode: "Debug Mendalam",
searchMode: "Pencarian Mendalam",
chatMode: "Chat",
helpMode: "Bantu Aku",
whatMode: "Ini Apa",
imageMode: "Gambar",
videoMode: "Video",
editMode: "Edit",
language: "Bahasa",
promptIndonesian: "Indonesia",
promptEnglish: "Inggris",
task: "Tugas",
taskPlaceholder: "Tulis tugas kamu di sini...",
generatePrompt: "Buat Prompt",
output: "Hasil",
copy: "Salin",
copied: "Tersalin",
selected: "Terpilih",
characters: "karakter",
docsSearch: "Cari dokumen",
noResults: "Tidak ada hasil.",
docsVibe: "Cara kerja Vibe Coding.",
docsNormal: "Cara kerja Normal Chat."
}
};
function uiText(key) {
return translations[uiLanguage][key] || translations.english[key] || key;
}
function applyUiLanguage(language) {
uiLanguage = translations[language] ? language : "english";
document.documentElement.lang = uiLanguage === "indonesian" ? "id" : "en";
document.querySelectorAll("[data-i18n]").forEach(function (element) {
element.textContent = uiText(element.dataset.i18n);
});
document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
element.placeholder = uiText(element.dataset.i18nPlaceholder);
});
docsSubtitle.textContent = uiText(selectedDocsType === "normal" ? "docsNormal" : "docsVibe");
document.getElementById("generateSubtitle").textContent = uiText("generateSubtitle");
document.querySelectorAll("[data-ui-language]").forEach(function (button) {
button.classList.toggle("active", button.dataset.uiLanguage === uiLanguage);
});
try {
localStorage.setItem("promptProUiLanguage", uiLanguage);
} catch (error) {
}
requestAnimationFrame(function () {
placeAllLiquidIndicators();
});
}
function setLangDropdown(open) {
clearTimeout(langDropdownTimer);
langButton.setAttribute("aria-expanded", String(open));
if (open) {
langDropdown.hidden = false;
requestAnimationFrame(function () {
langDropdown.classList.add("open");
});
} else {
langDropdown.classList.remove("open");
langDropdownTimer = setTimeout(function () {
langDropdown.hidden = true;
}, 280);
}
}
function openDrawer() {
drawer.classList.add("open");
overlay.classList.add("open");
drawer.setAttribute("aria-hidden", "false");
menuButton.setAttribute("aria-expanded", "true");
document.body.style.overflow = "hidden";
}
function closeDrawer() {
drawer.classList.remove("open");
overlay.classList.remove("open");
drawer.setAttribute("aria-hidden", "true");
menuButton.setAttribute("aria-expanded", "false");
document.body.style.overflow = "";
clearTimeout(langDropdownTimer);
langDropdown.classList.remove("open");
langDropdown.hidden = true;
langButton.setAttribute("aria-expanded", "false");
}
function normalizeRouteChoice(value) {
const choice = String(value || "").toLowerCase();
if (choice === "vibe") {
return "code";
}
if (choice === "chat") {
return "normal";
}
if (choice === "code" || choice === "normal" || choice === "image") {
return choice;
}
return "";
}
function getRouteChoice() {
const parts = window.location.pathname.split("/").filter(Boolean);
return normalizeRouteChoice(parts[parts.length - 1]);
}
function setRouteChoice(choice) {
try {
const url = new URL(window.location.href);
let path = url.pathname.replace(/\/(code|normal|image)\/?$/, "/");
if (choice) {
if (path.endsWith("/index.html")) {
path = path.slice(0, -10) + choice;
} else {
path = path.replace(/\/?$/, "/" + choice);
}
}
url.pathname = path;
url.search = "";
window.history.replaceState(null, "", url);
} catch (error) {
}
}
function openRouteChoice(choice) {
if (!choice) {
return;
}
document.querySelectorAll("[data-tab]").forEach(function (tab) {
tab.classList.toggle("active", tab.dataset.tab === "generate");
});
document.querySelectorAll("[data-panel]").forEach(function (panel) {
panel.classList.toggle("active", panel.dataset.panel === "generate");
});
docsMenuButton.classList.remove("active");
showGenerateForm(choice);
window.scrollTo(0, 0);
requestAnimationFrame(function () {
placeAllLiquidIndicators();
});
}
function transitionScreen(onBlack) {
if (tabSwitching) {
return;
}
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
onBlack();
return;
}
tabSwitching = true;
tabTransition.style.pointerEvents = "auto";
const fadeIn = tabTransition.animate([
{ backdropFilter: "blur(0px)", backgroundColor: "rgba(0,0,0,0)" },
{ backdropFilter: "blur(18px)", backgroundColor: "rgba(0,0,0,0.72)", offset: 0.55 },
{ backdropFilter: "blur(24px)", backgroundColor: "rgba(0,0,0,1)" }
], {
duration: 680,
easing: "cubic-bezier(0.4, 0, 0.2, 1)",
fill: "forwards"
});
fadeIn.onfinish = function () {
onBlack();
const fadeOut = tabTransition.animate([
{ backdropFilter: "blur(24px)", backgroundColor: "rgba(0,0,0,1)" },
{ backdropFilter: "blur(10px)", backgroundColor: "rgba(0,0,0,0.55)", offset: 0.45 },
{ backdropFilter: "blur(0px)", backgroundColor: "rgba(0,0,0,0)" }
], {
duration: 820,
easing: "cubic-bezier(0.22, 1, 0.36, 1)",
fill: "forwards"
});
fadeOut.onfinish = function () {
tabTransition.style.pointerEvents = "none";
fadeIn.cancel();
fadeOut.cancel();
tabSwitching = false;
};
};
}
function switchTab(tabName, onBlack) {
if (tabSwitching) {
return;
}
const activePanel = document.querySelector("[data-panel].active");
const sameTab = activePanel && activePanel.dataset.panel === tabName;
if (sameTab && !onBlack) {
closeDrawer();
return;
}
function applyTab() {
document.querySelectorAll("[data-tab]").forEach(function (tab) {
tab.classList.toggle("active", tab.dataset.tab === tabName);
});
document.querySelectorAll("[data-panel]").forEach(function (panel) {
panel.classList.toggle("active", panel.dataset.panel === tabName);
});
docsMenuButton.classList.toggle("active", tabName === "docs");
if (tabName !== "docs") {
clearTimeout(docsDropdownTimer);
docsDropdown.classList.remove("open");
docsDropdown.hidden = true;
docsMenuButton.setAttribute("aria-expanded", "false");
}
if (tabName === "generate" && purposeChosen) {
setRouteChoice(selectedPurpose);
} else if (tabName === "generate" && !document.getElementById("imageLaterStage").hidden) {
setRouteChoice("image");
} else {
setRouteChoice("");
}
if (onBlack) {
onBlack();
}
closeDrawer();
window.scrollTo(0, 0);
requestAnimationFrame(function () {
placeAllLiquidIndicators();
});
}
transitionScreen(applyTab);
}
function showPurposeStage() {
document.getElementById("purposeStage").hidden = false;
document.getElementById("imageLaterStage").hidden = true;
document.getElementById("generateFormStage").hidden = true;
}
function showGenerateForm(purpose) {
purposeChosen = true;
selectedPurpose = purpose;
document.getElementById("purposeStage").hidden = true;
document.getElementById("imageLaterStage").hidden = true;
document.getElementById("generateFormStage").hidden = false;
document.getElementById("vibeModeRow").hidden = purpose !== "code";
document.getElementById("normalModeRow").hidden = purpose !== "normal";
document.getElementById("imageModeRow").hidden = purpose !== "image";
document.getElementById("generateSubtitle").textContent = uiText("generateSubtitle");
requestAnimationFrame(function () {
placeAllLiquidIndicators();
});
}
function showImageLater() {
document.getElementById("purposeStage").hidden = true;
document.getElementById("generateFormStage").hidden = true;
document.getElementById("imageLaterStage").hidden = false;
}
function setDocsDropdown(open) {
clearTimeout(docsDropdownTimer);
docsMenuButton.setAttribute("aria-expanded", String(open));
if (open) {
docsDropdown.hidden = false;
requestAnimationFrame(function () {
docsDropdown.classList.add("open");
});
} else {
docsDropdown.classList.remove("open");
docsDropdownTimer = setTimeout(function () {
docsDropdown.hidden = true;
}, 280);
}
}
function showDocsType(type) {
selectedDocsType = type;
document.getElementById("vibeDocs").hidden = type !== "vibe";
document.getElementById("normalDocs").hidden = type !== "normal";
docsSubtitle.textContent = uiText(type === "normal" ? "docsNormal" : "docsVibe");
document.querySelectorAll("[data-docs-type]").forEach(function (button) {
button.classList.toggle("active", button.dataset.docsType === type);
});
docsSearch.value = "";
noResults.hidden = true;
document.querySelectorAll("[data-doc-section]").forEach(function (section) {
section.hidden = false;
});
}
function updatePillTextColors(row) {
const indicator = row.querySelector(".liquid-indicator");
if (!indicator) {
return;
}
const indicatorRect = indicator.getBoundingClientRect();
row.querySelectorAll(".pill").forEach(function (button) {
const buttonRect = button.getBoundingClientRect();
const overlapWidth = Math.max(0, Math.min(buttonRect.right, indicatorRect.right) - Math.max(buttonRect.left, indicatorRect.left));
const overlapHeight = Math.max(0, Math.min(buttonRect.bottom, indicatorRect.bottom) - Math.max(buttonRect.top, indicatorRect.top));
const buttonArea = Math.max(1, buttonRect.width * buttonRect.height);
let ratio = Math.min(1, overlapWidth * overlapHeight / buttonArea);
ratio = ratio * ratio * (3 - 2 * ratio);
const channel = Math.round(255 * (1 - ratio));
button.style.color = "rgb(" + channel + ", " + channel + ", " + channel + ")";
button.style.borderColor = "rgba(255,255,255," + (0.22 * (1 - ratio)) + ")";
});
}
function placeLiquidIndicator(row) {
const indicator = row.querySelector(".liquid-indicator");
const activeButton = indicator && indicator.liquidTarget ? indicator.liquidTarget : row.querySelector(".pill.active");
if (!indicator || !activeButton) {
return;
}
const rowRect = row.getBoundingClientRect();
const buttonRect = activeButton.getBoundingClientRect();
if (buttonRect.width === 0) {
return;
}
indicator.getAnimations().forEach(function (animation) {
animation.cancel();
});
indicator.style.width = buttonRect.width + "px";
indicator.style.height = buttonRect.height + "px";
indicator.style.transform = "translate(" + (buttonRect.left - rowRect.left) + "px, " + (buttonRect.top - rowRect.top) + "px)";
if (indicator.liquidTarget) {
row.querySelectorAll(".pill").forEach(function (button) {
button.classList.toggle("active", button === activeButton);
});
indicator.liquidTarget = null;
}
updatePillTextColors(row);
}
function placeAllLiquidIndicators() {
document.querySelectorAll(".pill-row").forEach(function (row) {
placeLiquidIndicator(row);
});
}
function moveLiquidIndicator(clickedButton) {
const row = clickedButton.parentElement;
const indicator = row.querySelector(".liquid-indicator");
const oldButton = row.querySelector(".pill.active");
if (!indicator || clickedButton === indicator.liquidTarget) {
return;
}
if (!indicator.liquidTarget && clickedButton === oldButton) {
return;
}
indicator.liquidTarget = clickedButton;
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
placeLiquidIndicator(row);
return;
}
const rowRect = row.getBoundingClientRect();
const targetRect = clickedButton.getBoundingClientRect();
const indicatorRect = indicator.getBoundingClientRect();
const oldRect = oldButton ? oldButton.getBoundingClientRect() : targetRect;
const hasIndicator = indicatorRect.width > 0;
const startX = (hasIndicator ? indicatorRect.left : oldRect.left) - rowRect.left;
const startY = (hasIndicator ? indicatorRect.top : oldRect.top) - rowRect.top;
const startWidth = hasIndicator ? indicatorRect.width : oldRect.width;
const startHeight = hasIndicator ? indicatorRect.height : oldRect.height;
const targetX = targetRect.left - rowRect.left;
const targetY = targetRect.top - rowRect.top;
const targetWidth = targetRect.width;
const targetHeight = targetRect.height;
const sameRow = Math.abs(targetY - startY) < 4;
const verticalDistance = Math.abs(targetY - startY);
const horizontalDistance = Math.abs(targetX - startX);
const pathDistance = sameRow ? horizontalDistance : verticalDistance + horizontalDistance;
const duration = Math.min(940, Math.max(520, 450 + pathDistance * 0.95));
indicator.getAnimations().forEach(function (animation) {
animation.cancel();
});
indicator.style.width = startWidth + "px";
indicator.style.height = startHeight + "px";
indicator.style.transform = "translate(" + startX + "px, " + startY + "px)";
let keyframes;
if (sameRow) {
const direction = targetX >= startX ? 1 : -1;
const stretchX = startX + (targetX - startX) * 0.38;
const stretchWidth = Math.min(rowRect.width, Math.max(startWidth, targetWidth) + horizontalDistance * 0.34);
const overshootX = targetX + direction * 5;
keyframes = [
{ transform: "translate(" + startX + "px, " + startY + "px)", width: startWidth + "px", height: startHeight + "px", offset: 0 },
{ transform: "translate(" + stretchX + "px, " + targetY + "px)", width: stretchWidth + "px", height: startHeight * 0.82 + "px", offset: 0.42 },
{ transform: "translate(" + overshootX + "px, " + targetY + "px)", width: targetWidth * 1.04 + "px", height: targetHeight * 0.96 + "px", offset: 0.82 },
{ transform: "translate(" + targetX + "px, " + targetY + "px)", width: targetWidth + "px", height: targetHeight + "px", offset: 1 }
];
} else {
const direction = targetX >= startX ? 1 : -1;
const verticalOffset = Math.min(0.62, Math.max(0.24, verticalDistance / Math.max(1, pathDistance) * 0.8));
const cornerOffset = Math.min(0.78, verticalOffset + 0.16);
const overshootX = targetX + direction * 5;
keyframes = [
{ transform: "translate(" + startX + "px, " + startY + "px)", width: startWidth + "px", height: startHeight + "px", offset: 0 },
{ transform: "translate(" + startX + "px, " + targetY + "px)", width: startWidth * 0.86 + "px", height: startHeight * 1.22 + "px", offset: verticalOffset },
{ transform: "translate(" + (startX + (targetX - startX) * 0.45) + "px, " + targetY + "px)", width: Math.max(startWidth, targetWidth) * 1.16 + "px", height: targetHeight * 0.86 + "px", offset: cornerOffset },
{ transform: "translate(" + overshootX + "px, " + targetY + "px)", width: targetWidth * 1.04 + "px", height: targetHeight * 0.96 + "px", offset: 0.9 },
{ transform: "translate(" + targetX + "px, " + targetY + "px)", width: targetWidth + "px", height: targetHeight + "px", offset: 1 }
];
}
const animation = indicator.animate(keyframes, {
duration: duration,
easing: "cubic-bezier(0.22, 1, 0.36, 1)",
fill: "forwards"
});
function trackLiquidText() {
updatePillTextColors(row);
if (animation.playState === "running") {
requestAnimationFrame(trackLiquidText);
}
}
requestAnimationFrame(trackLiquidText);
animation.onfinish = function () {
if (indicator.liquidTarget === clickedButton) {
indicator.liquidTarget = null;
}
row.querySelectorAll(".pill").forEach(function (button) {
button.classList.toggle("active", button === clickedButton);
});
indicator.style.width = targetWidth + "px";
indicator.style.height = targetHeight + "px";
indicator.style.transform = "translate(" + targetX + "px, " + targetY + "px)";
animation.cancel();
updatePillTextColors(row);
};
}
function setActivePill(selector, clickedButton) {
moveLiquidIndicator(clickedButton);
}
window.addEventListener("resize", function () {
placeAllLiquidIndicators();
});
function commandForMode(mode) {
if (mode === "clone") {
return "!clonesystem";
}
if (mode === "debug") {
return "!deepdebug";
}
if (mode === "search") {
return "!deepsearch";
}
return "";
}
function commandForNormalMode(mode) {
if (mode === "help") {
return "!helpme";
}
if (mode === "search") {
return "!deepsearch";
}
if (mode === "what") {
return "!whathis";
}
return "";
}
function commandForImageMode(mode) {
if (mode === "video") {
return "!video";
}
if (mode === "edit") {
return "!edit";
}
if (mode === "help") {
return "!helpme";
}
if (mode === "search") {
return "!deepsearch";
}
if (mode === "what") {
return "!whathis";
}
return "!image";
}
function buildPrompt() {
const task = taskInput.value.trim();
if (selectedPurpose === "normal") {
const normalTemplate = selectedLanguage === "english" ? normalEnglishTemplate : normalIndonesianTemplate;
const normalCommand = commandForNormalMode(selectedNormalMode);
let normalContent = task;
if (normalCommand && task) {
normalContent = normalCommand + " " + task;
}
if (normalCommand && !task) {
normalContent = normalCommand;
}
if (!normalContent) {
return normalTemplate;
}
return normalTemplate.replace("<prompt>\n\n<prompt/>", function () {
return "<prompt>\n" + normalContent + "\n<prompt/>";
});
}
if (selectedPurpose === "image") {
const imageTemplate = selectedLanguage === "english" ? imageEnglishTemplate : imageIndonesianTemplate;
const imageCommand = commandForImageMode(selectedImageMode);
let imageContent = imageCommand;
if (task) {
imageContent = imageCommand + " " + task;
}
return imageTemplate.replace("<prompt>\n\n<prompt/>", function () {
return "<prompt>\n" + imageContent + "\n<prompt/>";
});
}
const command = commandForMode(selectedMode);
let promptContent = task;
if (command && task) {
promptContent = command + " " + task;
}
if (command && !task) {
promptContent = command;
}
const template = selectedLanguage === "english" ? englishTemplate : indonesianTemplate;
if (!promptContent) {
return template;
}
return template.replace("<prompt>\n\n<prompt/>", function () {
return "<prompt>\n" + promptContent + "\n<prompt/>";
});
}
function clampMagnetic(value) {
return Math.max(-18, Math.min(18, value));
}
function resetMagnetic() {
cancelAnimationFrame(magneticFrame);
getStarted.style.setProperty("--mx", "0px");
getStarted.style.setProperty("--my", "0px");
getStarted.style.setProperty("--scale", "1");
getStartedText.style.setProperty("--tx", "0px");
getStartedText.style.setProperty("--ty", "0px");
}
menuButton.addEventListener("click", openDrawer);
closeButton.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
document.addEventListener("keydown", function (event) {
if (event.key === "Escape") {
closeDrawer();
}
});
document.querySelectorAll("[data-tab]").forEach(function (tab) {
tab.addEventListener("click", function () {
switchTab(tab.dataset.tab);
});
});
document.querySelectorAll("[data-mode]").forEach(function (button) {
button.addEventListener("click", function () {
selectedMode = button.dataset.mode;
setActivePill("[data-mode]", button);
});
});
document.querySelectorAll("[data-normal-mode]").forEach(function (button) {
button.addEventListener("click", function () {
selectedNormalMode = button.dataset.normalMode;
setActivePill("[data-normal-mode]", button);
});
});
document.querySelectorAll("[data-image-mode]").forEach(function (button) {
button.addEventListener("click", function () {
selectedImageMode = button.dataset.imageMode;
setActivePill("[data-image-mode]", button);
});
});
document.querySelectorAll("[data-language]").forEach(function (button) {
button.addEventListener("click", function () {
selectedLanguage = button.dataset.language;
setActivePill("[data-language]", button);
});
});
generateButton.addEventListener("click", function () {
generatedOutput = buildPrompt();
output.textContent = generatedOutput;
output.classList.remove("output-reveal");
void output.offsetWidth;
output.classList.add("output-reveal");
charCount.textContent = String(generatedOutput.length);
copyButton.disabled = false;
copyButton.textContent = uiText("copy");
});
copyButton.addEventListener("click", async function () {
if (!generatedOutput) {
return;
}
try {
await navigator.clipboard.writeText(generatedOutput);
copyButton.textContent = uiText("copied");
} catch (error) {
const range = document.createRange();
range.selectNodeContents(output);
const selection = window.getSelection();
selection.removeAllRanges();
selection.addRange(range);
copyButton.textContent = uiText("selected");
}
setTimeout(function () {
copyButton.textContent = uiText("copy");
}, 1400);
});
getStarted.addEventListener("click", function () {
if (!purposeChosen) {
showPurposeStage();
}
switchTab("generate");
});
document.getElementById("vibeCodingButton").addEventListener("click", function () {
transitionScreen(function () {
showGenerateForm("code");
setRouteChoice("code");
});
});
document.getElementById("normalChatButton").addEventListener("click", function () {
transitionScreen(function () {
showGenerateForm("normal");
setRouteChoice("normal");
});
});
document.getElementById("imageGenerateButton").addEventListener("click", function () {
transitionScreen(function () {
showGenerateForm("image");
setRouteChoice("image");
});
});
document.getElementById("imageBackButton").addEventListener("click", function () {
transitionScreen(function () {
showPurposeStage();
setRouteChoice("");
});
});
document.getElementById("changePurposeButton").addEventListener("click", function () {
transitionScreen(function () {
purposeChosen = false;
generatedOutput = "";
output.textContent = "";
output.classList.remove("output-reveal");
charCount.textContent = "0";
copyButton.disabled = true;
copyButton.textContent = uiText("copy");
showPurposeStage();
setRouteChoice("");
});
});
magneticWrap.addEventListener("pointermove", function (event) {
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
return;
}
cancelAnimationFrame(magneticFrame);
magneticFrame = requestAnimationFrame(function () {
const rect = magneticWrap.getBoundingClientRect();
const centerX = rect.left + rect.width / 2;
const centerY = rect.top + rect.height / 2;
const deltaX = event.clientX - centerX;
const deltaY = event.clientY - centerY;
const distance = Math.hypot(deltaX, deltaY);
if (distance > 120) {
resetMagnetic();
return;
}
const moveX = clampMagnetic(deltaX * 0.35);
const moveY = clampMagnetic(deltaY * 0.35);
getStarted.style.transition = "transform 120ms ease-out, box-shadow 120ms ease";
getStartedText.style.transition = "transform 120ms ease-out";
getStarted.style.setProperty("--mx", moveX + "px");
getStarted.style.setProperty("--my", moveY + "px");
getStarted.style.setProperty("--scale", "1.03");
getStartedText.style.setProperty("--tx", moveX * 0.42 + "px");
getStartedText.style.setProperty("--ty", moveY * 0.42 + "px");
});
});
magneticWrap.addEventListener("pointerleave", function () {
getStarted.style.transition = "";
getStartedText.style.transition = "";
resetMagnetic();
});
document.querySelectorAll("[data-doc-button]").forEach(function (button) {
button.addEventListener("click", function () {
const section = button.parentElement;
const isOpen = button.getAttribute("aria-expanded") === "true";
button.setAttribute("aria-expanded", String(!isOpen));
section.classList.toggle("open", !isOpen);
});
});
langButton.addEventListener("click", function () {
setLangDropdown(langDropdown.hidden);
});
document.querySelectorAll("[data-ui-language]").forEach(function (button) {
button.addEventListener("click", function () {
applyUiLanguage(button.dataset.uiLanguage);
setLangDropdown(false);
});
});
docsMenuButton.addEventListener("click", function () {
setDocsDropdown(docsDropdown.hidden);
});
document.querySelectorAll("[data-docs-type]").forEach(function (button) {
button.addEventListener("click", function () {
const type = button.dataset.docsType;
const activePanel = document.querySelector("[data-panel].active");
if (type === selectedDocsType && activePanel && activePanel.dataset.panel === "docs") {
closeDrawer();
return;
}
switchTab("docs", function () {
showDocsType(type);
});
});
});
docsSearch.addEventListener("input", function () {
const keyword = docsSearch.value.trim().toLowerCase();
let visibleCount = 0;
const docsGroup = selectedDocsType === "normal" ? document.getElementById("normalDocs") : document.getElementById("vibeDocs");
docsGroup.querySelectorAll("[data-doc-section]").forEach(function (section) {
const isVisible = section.textContent.toLowerCase().includes(keyword);
section.hidden = !isVisible;
if (isVisible) {
visibleCount += 1;
}
});
noResults.hidden = visibleCount !== 0;
});

try {
applyUiLanguage(localStorage.getItem("promptProUiLanguage") || "english");
} catch (error) {
applyUiLanguage("english");
}
openRouteChoice(getRouteChoice());
