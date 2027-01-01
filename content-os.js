/* ============================================================
   दीपंशु प्रजापति CS स्टडी हब — M2: Operating System (2025-26)
   ALL 6 Official Modules (I–VI) + ALL 20 Practical Tasks +
   Exam Pattern + Reference Books + 20 Hindi MCQs!
   ============================================================ */

window.OS_UNITS = [
  {
    id: "os-m1",
    badge: "मॉड्यूल I",
    group: "M2 Operating System सिलेबस",
    title: "IKS & भारतीय तर्क प्रणाली (न्याय, मीमांसा) OS में",
    short: "IKS: न्याय & मीमांसा",
    time: "18 मिनट",
    summary: "आपकी M2 PDF का पहला मॉड्यूल (08 Lectures): भारतीय न्याय और मीमांसा तर्क प्रणाली, प्राचीन संसाधन बँटवारे (अर्थशास्त्र/मंदिर कतार) और आधुनिक OS शेड्यूलिंग की तुलना!",
    sections: [
      {
        id: "os1-s1",
        h: "1. न्याय, मीमांसा और प्राचीन संसाधन प्रबंधन",
        cartoon: "osNyaya",
        caption: "आधुनिक OS जो काम CPU Scheduling और Deadlock से करता है, वही सिद्धांत प्राचीन भारत के न्याय, मीमांसा और अर्थशास्त्र में भी मौजूद थे!",
        bullets: [
          "<strong>न्याय दर्शन (Nyaya Logic):</strong> 5-चरणीय अनुमान प्रणाली — <em>प्रतिज्ञा, हेतु, उदाहरण, उपनय, निगमन</em> — कंप्यूटर को तर्कसंगत निर्णय लेने की स्पष्ट विधि दिखाती है।",
          "<strong>मीमांसा (Mimansa Rules):</strong> नियम-व्याख्या और दो विरोधी नियमों के टकराव को सुलझाना — बिल्कुल OS के <strong>Priority Resolution &amp; Access Rules</strong> जैसा!",
          "<strong>प्राचीन संसाधन बँटवारा (Resource Allocation):</strong> नहर के पानी की बारी प्रणाली = <strong>Round Robin</strong> · राजा के खज़ाने की प्राथमिकता = <strong>Priority Scheduling</strong> · पहले आओ पहले पाओ = <strong>FCFS</strong>!"
        ],
        table: {
          head: ["प्राचीन भारतीय विधि", "आधुनिक OS समकक्ष (Parallel)"],
          rows: [
            ["मंदिर/लंगर में क्रम से बारी", "FCFS (First-Come-First-Served)"],
            ["नहर/सिंचाई में तय समय बारी", "Round Robin (Time Quantum)"],
            ["आपातकालीन काम पहले निपटाना", "Priority Scheduling"],
            ["मीमांसा नियम-विरोध समाधान", "Deadlock Avoidance / Conflict Resolution"]
          ]
        },
        exam: {
          t: "कॉलेज एग्जाम उत्तर (English - 10 Marks): IKS & Computational Logic in OS",
          b: "<p>Traditional Indian systems provide structured foundations for OS resource management: <strong>Nyaya</strong> offers formal step-by-step inference for debugging and decision logic; <strong>Mimansa</strong> offers systematic rule interpretation and conflict resolution similar to OS synchronization and access-control policies; ancient water-turn and queue systems directly parallel <strong>FCFS, Round Robin, and Priority CPU scheduling</strong>.</p>"
        }
      }
    ]
  },

  {
    id: "os-m2",
    badge: "मॉड्यूल II",
    group: "M2 Operating System सिलेबस",
    title: "OS परिचय, प्रकार, Kernel/Shell, Architecture & Booting",
    short: "OS परिचय & Booting",
    time: "24 मिनट",
    summary: "OS क्या है? इसके 6 मुख्य प्रकार, Kernel बनाम Shell बनाम System Calls, Monolithic / Layered / Microkernel वास्तुकला, और Power On से डेस्कटॉप तक पूरी बूटिंग यात्रा!",
    sections: [
      {
        id: "os2-s1",
        h: "1. Operating System क्या है और बूटिंग कैसे होती है?",
        cartoon: "osBootKernel",
        caption: "OS कंप्यूटर का 'प्रिंसिपल/मैनेजर' है — यह आपके (User) और हार्डवेयर (CPU/RAM/Disk) के बीच पुल बनाता है!",
        table: {
          head: ["OS का प्रकार", "आसान हिंदी उदाहरण"],
          rows: [
            ["<strong>Batch OS</strong>", "एक जैसे कामों को इकट्ठा करके बैच में चलाना (पुराने बैंक बिलिंग)"],
            ["<strong>Time-Sharing OS</strong>", "कई यूज़र्स को बारी-बारी से तेज़ CPU समय (Linux, Windows)"],
            ["<strong>Distributed OS</strong>", "कई कंप्यूटर नेटवर्क से जुड़कर एक जैसे काम करें"],
            ["<strong>Real-Time OS (RTOS)</strong>", "सटीक माइक्रो-सेकंड समय सीमा (एयरक्राफ्ट, ICU मशीन, रोबोट)"],
            ["<strong>Multiprocessor OS</strong>", "एक सिस्टम में कई CPU कोर मिलकर तेज़ काम करें"],
            ["<strong>Mobile OS</strong>", "स्मार्टफ़ोन के लिए (Android, iOS)"]
          ]
        }
      },
      {
        id: "os2-s2",
        h: "2. Monolithic vs Layered vs Microkernel Architecture",
        table: {
          head: ["Architecture", "खासियत", "उदाहरण"],
          rows: [
            ["<strong>Monolithic</strong>", "सभी OS सेवाएँ एक ही बड़े Kernel में — बहुत तेज़, पर 1 बग पूरे OS को क्रैश कर सकता है", "पारंपरिक Unix / Linux"],
            ["<strong>Layered</strong>", "प्याज़ के छिलकों जैसी परतें (Layer 0 हार्डवेयर → ऊपर User UI) — सुधारना आसान", "THE OS, आधुनिक डिज़ाइन"],
            ["<strong>Microkernel</strong>", "Kernel में सिर्फ़ ज़रूरी काम (IPC, Scheduling), बाकी बाहर — सबसे सुरक्षित!", "QNX, Minix, Mach"]
          ]
        }
      }
    ]
  },

  {
    id: "os-m3",
    badge: "मॉड्यूल III",
    group: "M2 Operating System सिलेबस",
    title: "Process, PCB, CPU Scheduling, Synchronization & Deadlock",
    short: "Process, Scheduling & Deadlock",
    time: "36 मिनट",
    summary: "M2 का सबसे ज़्यादा नंबर दिलाने वाला अध्याय! Process States, PCB, Threads, Context Switching, FCFS/SJF/Round Robin/Priority, Semaphores/Mutex, IPC और Deadlock!",
    sections: [
      {
        id: "os3-s1",
        h: "1. प्रोसेस, PCB, Threads और Context Switching",
        cartoon: "osProcessStates",
        caption: "डिस्क पर पड़ी फ़ाइल = Program। जब वह RAM में चल रही हो = Process! हर प्रोसेस का पहचान पत्र = PCB (Process Control Block)।",
        bullets: [
          "<strong>PCB में क्या होता है?</strong> Process ID (PID), State, Program Counter, Registers, Memory info, I/O list।",
          "<strong>Thread:</strong> प्रोसेस का हल्का उप-भाग (Lightweight Process) — एक ब्राउज़र में वीडियो + डाउनलोड अलग-अलग थ्रेड्स हैं।",
          "<strong>Context Switching:</strong> CPU एक प्रोसेस की हालत PCB में सेव करके तुरंत दूसरे प्रोसेस पर स्विच करता है।",
          "<strong>IPC (Inter-Process Communication):</strong> दो प्रोसेस आपस में <strong>Pipes</strong> या <strong>Shared Memory</strong> से बात करते हैं।"
        ]
      },
      {
        id: "os3-s2",
        h: "2. CPU Scheduling एल्गोरिदम (लाइव सिमुलेटर 'OS टूल्स' में!)",
        table: {
          head: ["Algorithm", "नियम", "खूबी / कमी"],
          rows: [
            ["<strong>FCFS</strong>", "जो पहले आया उसे पहले CPU", "आसान, पर लंबी जॉब से <em>Convoy Effect</em>"],
            ["<strong>SJF</strong>", "सबसे छोटा Burst Time पहले", "न्यूनतम औसत Waiting Time (Starvation संभव)"],
            ["<strong>Round Robin</strong>", "हर प्रोसेस को तय Time Quantum (जैसे 2ms)", "Time-sharing के लिए सबसे बढ़िया व न्यायपूर्ण!"],
            ["<strong>Priority</strong>", "ज़रूरी (उच्च प्राथमिकता) काम पहले", "Aging से Starvation रोकते हैं"],
            ["<strong>Multilevel Queue</strong>", "System/Interactive/Batch की अलग-अलग कतारें", "बड़े आधुनिक OS में उपयोगी"]
          ]
        },
        tip: {
          t: "फॉर्मूला याद रखो (एग्जाम न्यूमेरिकल के लिए!)",
          d: "<strong>TAT (Turnaround Time)</strong> = Completion Time − Arrival Time &nbsp;|&nbsp; <strong>WT (Waiting Time)</strong> = TAT − Burst Time। ऊपर <strong>\"OS टूल्स\"</strong> में लाइव Gantt Chart बनाकर अभ्यास करो!"
        }
      },
      {
        id: "os3-s3",
        h: "3. Synchronization & Deadlock (4 Coffman शर्तें + Banker's Algorithm)",
        cartoon: "osDeadlock",
        caption: "अगर 4 शर्तों (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) में से कोई एक भी तोड़ दो तो Deadlock कभी नहीं होगा!",
        bullets: [
          "<strong>Mutex &amp; Semaphore:</strong> Critical Section में एक साथ दो प्रोसेस को घुसने से रोकते हैं (<code>wait()/P</code> और <code>signal()/V</code>)।",
          "<strong>क्लासिक समस्याएँ:</strong> Producer-Consumer (Bounded Buffer) और Reader-Writer समस्या।",
          "<strong>Deadlock निपटान:</strong> Prevention (1 शर्त तोड़ो), Avoidance (<strong>Banker's Algorithm</strong> — Safe Sequence जाँचो), Detection &amp; Recovery (प्रोसेस मारो/रोलबैक करो)।"
        ]
      }
    ]
  },

  {
    id: "os-m4",
    badge: "मॉड्यूल IV",
    group: "M2 Operating System सिलेबस",
    title: "Memory Management, Paging, Virtual Memory & Thrashing",
    short: "Memory, Paging & LRU",
    time: "30 मिनट",
    summary: "RAM का स्मार्ट इस्तेमाल! First/Best/Worst Fit, Paging vs Segmentation, Demand Paging, Page Replacement (FIFO, LRU, Optimal), Thrashing, Buddy System & Slab Allocator!",
    sections: [
      {
        id: "os4-s1",
        h: "1. Memory Hierarchy, Fit Strategies & Paging",
        cartoon: "osMemoryPaging",
        caption: "Paging में Fixed आकार के पन्ने होते हैं (Internal Fragmentation); Segmentation में अर्थ के अनुसार अलग आकार के खंड (External Fragmentation)!",
        bullets: [
          "<strong>First Fit:</strong> पहला पर्याप्त खाली ब्लॉक दे दो (तेज़!)। <strong>Best Fit:</strong> सबसे छोटा फिट ब्लॉक (कम बर्बादी)। <strong>Worst Fit:</strong> सबसे बड़ा ब्लॉक।",
          "<strong>Virtual Memory &amp; Demand Paging:</strong> पूरा प्रोग्राम नहीं, सिर्फ़ ज़रूरी Pages ही RAM में लोड होते हैं; न मिलने पर <strong>Page Fault</strong> होता है।",
          "<strong>Page Replacement:</strong> <strong>FIFO</strong> (सबसे पुराना हटाओ — <em>Belady's Anomaly</em> संभव!), <strong>LRU</strong> (सबसे ज़्यादा समय से इस्तेमाल न हुआ हटाओ), <strong>Optimal</strong> (भविष्य में सबसे देर से आने वाला हटाओ)।",
          "<strong>Thrashing:</strong> जब सिस्टम काम करने से ज़्यादा समय Page बदलने (Swapping) में गँवाए! हल: Working Set / ज़्यादा RAM।",
          "<strong>Buddy System &amp; Slab Allocator:</strong> Linux Kernel की तेज़ 2-की-घात (Power of 2) और ऑब्जेक्ट-कैश मेमोरी तकनीकें।"
        ]
      }
    ]
  },

  {
    id: "os-m5",
    badge: "मॉड्यूल V",
    group: "M2 Operating System सिलेबस",
    title: "File Systems, Allocation, Disk Scheduling & RAID",
    short: "File, Disk & RAID",
    time: "28 मिनट",
    summary: "डिस्क पर फ़ाइलें कैसे जमा होती हैं? Contiguous/Linked/Indexed, FAT, Directory स्ट्रक्चर, Mounting, Disk Scheduling (FCFS/SSTF/SCAN/C-SCAN/LOOK) और RAID 0/1/5/10!",
    sections: [
      {
        id: "os5-s1",
        h: "1. Disk Scheduling लिफ्ट कार्टून & RAID तुलना",
        cartoon: "osDiskRaid",
        caption: "ऊपर 'OS टूल्स' के Disk सिमुलेटर में FCFS, SSTF, SCAN और C-SCAN चलाकर तुरंत Total Head Movement निकालो!",
        table: {
          head: ["File Allocation", "कैसे काम करती है", "खूबी / कमी"],
          rows: [
            ["<strong>Contiguous</strong>", "लगातार डिस्क ब्लॉक्स", "तेज़ Random Access, पर External Fragmentation"],
            ["<strong>Linked (FAT)</strong>", "हर ब्लॉक में अगले ब्लॉक का पता", "कोई Fragmentation नहीं, पर धीमी खोज"],
            ["<strong>Indexed (Inode)</strong>", "एक Index ब्लॉक में सभी पते", "तेज़ Direct Access (Linux में लोकप्रिय!)"]
          ]
        },
        table2: {
          head: ["RAID Level", "तकनीक", "मुख्य लाभ"],
          rows: [
            ["RAID 0", "Striping", "सबसे तेज़ रफ़्तार (कोई बैकअप नहीं!)"],
            ["RAID 1", "Mirroring", "100% सेफ़ कॉपी (आधी क्षमता)"],
            ["RAID 5", "Striping + Parity", "तेज़ी + 1 डिस्क फेल सुरक्षा (कम से कम 3 डिस्क)"],
            ["RAID 10", "Mirror + Stripe", "बढ़िया तेज़ी और सुरक्षा दोनों (4+ डिस्क)"]
          ]
        }
      }
    ]
  },

  {
    id: "os-m6",
    badge: "मॉड्यूल VI",
    group: "M2 Operating System सिलेबस",
    title: "OS Security, Cryptography & Cloud / Mobile / RTOS",
    short: "Security, Crypto & Cloud OS",
    time: "22 मिनट",
    summary: "CIA Triad सुरक्षा मॉडल, Authentication, Linux rwx अनुमतियाँ, Threats & IDS, Encryption, और आधुनिक Cloud OS, Mobile OS व Real-Time OS!",
    sections: [
      {
        id: "os6-s1",
        h: "1. OS सुरक्षा कवच & आधुनिक रुझान",
        cartoon: "osSecurity",
        caption: "Linux में हर फ़ाइल के 3 अधिकार होते हैं: Read (r=4), Write (w=2), Execute (x=1) — chmod 755 का असली जादू 'OS टूल्स' में देखो!",
        bullets: [
          "<strong>Authentication vs Authorization:</strong> पहले पहचान साबित करो (Password/OTP/Biometric), फिर तय करो कि क्या देखने/बदलने की अनुमति है (Access Control)।",
          "<strong>Threats &amp; IDS:</strong> Malware, Ransomware, Trojan, Phishing, Buffer Overflow — इन पर नज़र रखने वाला सिस्टम <strong>IDS (Intrusion Detection System)</strong>।",
          "<strong>Cryptography:</strong> Plaintext → Ciphertext (Encryption) ताकि चोरी होने पर भी कोई पढ़ न पाए (Symmetric: AES / Asymmetric: RSA)।",
          "<strong>उभरते OS:</strong> <strong>Cloud OS</strong> (ब्राउज़र/क्लाउड संसाधन), <strong>Mobile OS</strong> (Android/iOS बैटरी व सैंडबॉक्स सुरक्षा), <strong>RTOS</strong> (तुरंत जवाब — कार एयरबैग, मेडिकल)।"
        ]
      }
    ]
  },

  {
    id: "os-practicals",
    badge: "20 लैब",
    group: "M2 Operating System सिलेबस",
    title: "आधिकारिक 20 OS Practical Tasks (C, Shell, Python)",
    short: "सभी 20 OS प्रैक्टिकल",
    time: "40 मिनट",
    summary: "आपकी M2 PDF (Page 7) में दिए गए सभी 20 आधिकारिक प्रैक्टिकल कार्यों के तैयार कोड और कमांड! साथ में परीक्षा पैटर्न (30 CCE + 70 UE = 100 Marks)।",
    sections: [
      {
        id: "osp-meta",
        h: "1. आधिकारिक M2 परीक्षा पैटर्न & प्रमुख पुस्तकें",
        table: {
          head: ["विवरण", "जानकारी"],
          rows: [
            ["Course Code &amp; Credits", "<strong>M2</strong> · Theory: 4 Credits (60 Hrs) + Practical: 2 Credits (30 Labs)"],
            ["अंक वितरण", "Max <strong>100</strong> (30 CCE + 70 UE) | समय: <strong>3 घंटे</strong> | Min Pass: <strong>35</strong>"],
            ["प्रमुख पुस्तकें", "Operating System Concepts (Silberschatz, Galvin, Gagne) · Modern OS (Tanenbaum) · William Stallings · D. M. Dhamdhere · Linux Kernel Dev (Robert Love)"]
          ]
        }
      },
      {
        id: "osp-cmds",
        h: "2. Practicals #1, #2, #18: Shell Info + Linux Commands + Permission Bits",
        code: [
          {
            t: "os_lab_1_2_18.sh",
            s: `#!/bin/bash
# Practical 1: System information
echo "OS Name: $(uname -s)"
echo "Kernel: $(uname -r)"
lscpu | grep "Model name"

# Practical 2: Basic Linux commands
ls -la; mkdir demo; cp a.txt demo/; mv demo/a.txt demo/b.txt
rm demo/b.txt; ps aux; top -n 1; df -h; du -sh *
# Practical 18: Permission bits (r=4, w=2, x=1)
chmod 755 script.sh    # Owner: rwx(7), Group: r-x(5), Other: r-x(5)
chown user:group script.sh`,
            o: `OS Name: Linux
Kernel: 6.x.x-generic
Model name: Intel/AMD CPU`
          }
        ]
      },
      {
        id: "osp-c",
        h: "3. Practicals #3, #13, #20: System Calls (`fork`, File Syscalls, Pipes IPC)",
        code: [
          {
            t: "os_syscalls_ipc.c",
            s: `// Practical 3: fork(), wait(), getpid(), getppid()
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>
int main() {
    pid_t pid = fork();
    if (pid == 0) {
        printf("Child PID=%d, Parent PID=%d\\n", getpid(), getppid());
    } else {
        wait(NULL);
        printf("Parent PID=%d done!\\n", getpid());
    }
    return 0;
}
// Practical 13: open(), write(), read(), close() -> <fcntl.h>
// Practical 20: IPC using pipe(fd) -> child writes fd[1], parent reads fd[0]!`,
            o: `Child PID=1042, Parent PID=1041
Parent PID=1041 done!`
          }
        ]
      },
      {
        id: "osp-py",
        h: "4. Practicals #4–#12, #14–#17, #19 (Python में तैयार लॉजिक + सिमुलेटर)",
        code: [
          {
            t: "os_algos_python.py",
            s: `# Practical 4 (FCFS): Waiting Time & Turnaround Time
bt = [5, 3, 8]; wt = [0]
for i in range(1, len(bt)): wt.append(wt[i-1] + bt[i-1])
tat = [wt[i] + bt[i] for i in range(len(bt))]
print("FCFS WT:", wt, "Avg:", round(sum(wt)/len(wt), 2))
print("FCFS TAT:", tat, "Avg:", round(sum(tat)/len(tat), 2))

# Practical 17: Simple User Authentication (File-based idea)
users = {"deepanshu": "py2026"}
u, p = "deepanshu", "py2026"
print("Login:", "सफल ✓" if users.get(u) == p else "असफल ✗")

# Practical 19: Caesar Cipher Encryption & Decryption
def caesar(text, shift):
    res = ""
    for ch in text:
        res += chr((ord(ch) - 65 + shift) % 26 + 65) if ch.isupper() else ch
    return res
enc = caesar("HELLO", 3)
print("Encrypted:", enc, "| Decrypted:", caesar(enc, -3))`,
            o: `FCFS WT: [0, 5, 8] Avg: 4.33
FCFS TAT: [5, 8, 16] Avg: 9.67
Login: सफल ✓
Encrypted: KHOOR | Decrypted: HELLO`
          }
        ],
        tip: {
          t: "बाकी सभी Algorithms (SJF, Round Robin, Priority, First/Best/Worst Fit, FIFO/LRU/Optimal, Disk FCFS/SSTF/SCAN/C-SCAN, FAT, Banker's, Producer-Consumer, Reader-Writer)",
          d: "<strong>ऊपर \"OS टूल्स\"</strong> में जाकर CPU Scheduling, Page Replacement और Disk Scheduling को अपने नंबर डालकर लाइव चलाएँ! परीक्षा के लिए: <strong>Banker's Algorithm</strong> में <code>Need = Max - Allocation</code> और Safe Sequence ढूँढें; <strong>Producer-Consumer</strong> में <code>mutex, empty, full</code> 3 सेमाफ़ोर; <strong>Reader-Writer</strong> में <code>read_count + wrt mutex</code>; <strong>Segmentation</strong> में <code>Base + Offset (Offset &lt; Limit)</code>!"
        }
      }
    ]
  }
];

window.OS_QUIZ = [
  { q: "OS में Kernel का क्या काम होता है?", opts: ["सिर्फ़ गेम चलाना", "हार्डवेयर व संसाधनों का मुख्य प्रबंधन", "फ़ोटो एडिट करना", "ब्राउज़र बनाना"], ans: 1, exp: "Kernel OS का सबसे मुख्य दिल है जो CPU, RAM और डिवाइस संभालता है।" },
  { q: "कंप्यूटर चालू करने की प्रक्रिया को क्या कहते हैं?", opts: ["Debugging", "Booting", "Compiling", "Paging"], ans: 1, exp: "Power → BIOS/POST → Bootloader → Kernel लोड होने की यात्रा Booting है।" },
  { q: "न्याय व मीमांसा दर्शन OS में किससे जुड़ते हैं?", opts: ["सिर्फ़ ग्राफ़िक्स", "तर्कसंगत निर्णय व नियम-विरोधाभास समाधान", "वायरस", "हार्डवेयर केबल"], ans: 1, exp: "M2 Module-I: भारतीय तर्क प्रणालियाँ निर्णय व प्राथमिकता प्रबंधन का आधार हैं।" },
  { q: "किस OS में समय-सीमा (deadline) बेहद सख्त होती है?", opts: ["Batch OS", "Real-Time OS (RTOS)", "Desktop OS", "None"], ans: 1, exp: "हवाई जहाज़ व मेडिकल मशीनों में RTOS इस्तेमाल होता है।" },
  { q: "प्रोसेस की पूरी जानकारी किस ब्लॉक में रहती है?", opts: ["RAM Block", "PCB (Process Control Block)", "FAT", "Cache"], ans: 1, exp: "PCB में PID, State, Registers और Program Counter सेव रहते हैं।" },
  { q: "न्यूनतम औसत Waiting Time कौनसा CPU एल्गोरिदम देता है?", opts: ["FCFS", "SJF", "Round Robin", "FIFO"], ans: 1, exp: "Shortest Job First (SJF) सबसे छोटे काम पहले करके औसत इंतज़ार घटाता है।" },
  { q: "Round Robin शेड्यूलिंग किस पर आधारित है?", opts: ["फ़ाइल साइज", "Time Quantum", "डिस्क पता", "पासवर्ड"], ans: 1, exp: "हर प्रोसेस को बराबर तय समय (Quantum) बारी-बारी मिलता है।" },
  { q: "Deadlock के लिए कितनी Coffman शर्तें ज़रूरी हैं?", opts: ["2", "3", "4", "6"], ans: 2, exp: "Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait — चारों एक साथ!" },
  { q: "Deadlock Avoidance का प्रसिद्ध एल्गोरिदम कौनसा है?", opts: ["Bubble Sort", "Banker's Algorithm", "Binary Search", "SCAN"], ans: 1, exp: "Banker's Algorithm पहले Safe Sequence जाँचता है।" },
  { q: "कौनसा Page Replacement 'Belady's Anomaly' दिखा सकता है?", opts: ["LRU", "Optimal", "FIFO", "LFU"], ans: 2, exp: "FIFO में कभी-कभी फ़्रेम बढ़ाने पर भी Page Fault बढ़ जाते हैं!" },
  { q: "सबसे ज़्यादा समय से इस्तेमाल न हुआ पेज कौन हटाता है?", opts: ["FIFO", "LRU (Least Recently Used)", "FCFS", "SJF"], ans: 1, exp: "LRU हाल के उपयोग के आधार पर स्मार्ट निर्णय लेता है।" },
  { q: "Thrashing कब होती है?", opts: ["जब CPU ज़्यादा तेज़ हो", "जब सिस्टम ज़्यादा समय Page Swapping में गँवाए", "जब डिस्क खाली हो", "जब पासवर्ड गलत हो"], ans: 1, exp: "RAM कम होने पर लगातार Page Fault होते रहते हैं।" },
  { q: "कौनसा Fit सबसे छोटा पर्याप्त खाली ब्लॉक चुनता है?", opts: ["First Fit", "Best Fit", "Worst Fit", "Next Fit"], ans: 1, exp: "Best Fit सबसे कम जगह बचाता है (पर धीमा हो सकता है)।" },
  { q: "बिल्डिंग की लिफ्ट जैसा Disk Scheduling एल्गोरिदम?", opts: ["FCFS", "SCAN", "FIFO", "LRU"], ans: 1, exp: "SCAN एक दिशा में जाकर रास्ते के सभी अनुरोध पूरा करता है।" },
  { q: "कौनसा RAID लेवल Mirroring (100% कॉपी) करता है?", opts: ["RAID 0", "RAID 1", "RAID 5", "RAID 2"], ans: 1, exp: "RAID 1 में एक डिस्क की पूरी नकल दूसरी डिस्क पर रहती है।" },
  { q: "Linux में `chmod 755` में Owner को कौनसे अधिकार हैं?", opts: ["sirf read", "rwx (पढ़ना, लिखना, चलाना)", "rx", "koi nahi"], ans: 1, exp: "7 = 4(r) + 2(w) + 1(x)।" },
  { q: "CIA Triad में I का मतलब क्या है?", opts: ["Internet", "Integrity (छेड़छाड़ न हो)", "Input", "Index"], ans: 1, exp: "Confidentiality, Integrity, Availability — सुरक्षा के 3 स्तंभ!" },
  { q: "नया चाइल्ड प्रोसेस बनाने वाली Unix सिस्टम कॉल?", opts: ["open()", "fork()", "read()", "sleep()"], ans: 1, exp: "`fork()` वर्तमान प्रोसेस की एक चाइल्ड कॉपी बनाता है।" },
  { q: "IPC (दो प्रोसेस की बातचीत) किससे होती है?", opts: ["Pipes व Shared Memory", "Keyboard", "Monitor", "CSS"], ans: 0, exp: "Pipes और Shared Memory मुख्य IPC तरीके हैं।" },
  { q: "Microkernel वास्तुकला का सबसे बड़ा लाभ?", opts: ["ज़्यादा सुरक्षा और स्थिरता", "जीरो मेमोरी", "कोई IPC नहीं", "सिर्फ़ मोबाइल"], ans: 0, exp: "ज़्यादातर सेवाएँ Kernel से बाहर रहने से क्रैश का ख़तरा कम होता है।" }
];
