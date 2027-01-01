/* ============================================================
   पायथन दुनिया — M1 PDF Gap-Fill Pack (100% Syllabus Coverage!)
   Adds: Module I (IKS in Python), History & IDE Setup, Binary/XML,
   Multithreading, Tkinter, MySQL, Flask/Django, os/sys,
   ALL 12 Official M1 Lab Practicals & Part D Exam Blueprint!
   ============================================================ */

window.PYTHON_PDF_EXTRAS = [
  {
    id: "m1-iks",
    badge: "मॉड्यूल I",
    group: "M1 आधिकारिक सिलेबस (2025-26)",
    title: "Indian Knowledge System (IKS) in Python",
    short: "IKS: वैदिक गणित & पाणिनि",
    time: "20 मिनट",
    summary: "आपकी M1 सिलेबस PDF का पहला मॉड्यूल (08 Lectures): वैदिक गणित से तेज़ कैलकुलेशन, पाणिनि का अष्टाध्यायी व्याकरण और NLP, संस्कृत टेक्स्ट प्रोसेसिंग व प्राचीन पांडुलिपि डिजिटाइज़ेशन!",
    sections: [
      {
        id: "iks-s1",
        h: "1. भारतीय ज्ञान परंपरा (IKS) और आधुनिक Python का रिश्ता",
        cartoon: "iksPython",
        caption: "प्राचीन भारत ने हज़ारों साल पहले तेज़ गणना (वैदिक सूत्र) और नियम-आधारित व्याकरण (पाणिनि) खोज लिए थे — आज Python वही नियम AI और NLP में लगाता है!",
        bullets: [
          "<strong>वैदिक गणित (Vedic Mathematics):</strong> <em>ऊर्ध्व तिर्यग्भ्याम् (Urdhva-Tiryagbhyam)</em> व <em>एकाधिकेन पूर्वेण</em> सूत्रों से गुणा/वर्ग के चरण (steps) कम होते हैं — जिससे Algorithm की गति (Optimization) बढ़ती है।",
          "<strong>पाणिनि की अष्टाध्यायी (Panini's Grammar):</strong> लगभग 4,000 संक्षिप्त सूत्र (rules) जो भाषा को बिल्कुल कंप्यूटर प्रोग्राम की तरह बनाते हैं! आधुनिक कंप्यूटर साइंस का <strong>BNF (Backus-Naur Form)</strong> इसी से प्रेरित है।",
          "<strong>संस्कृत Computational Linguistics &amp; NLP:</strong> Tokenization (शब्द तोड़ना), संधि-विच्छेद के संकेत, श्लोक वर्गीकरण और AI अनुवाद।",
          "<strong>पांडुलिपि डिजिटाइज़ेशन (Manuscript Digitization):</strong> पुराने ताड़पत्र/ग्रंथों का OCR टेक्स्ट Python में UTF-8 से पढ़ना, साफ़ करना और सर्च करने योग्य बनाना।"
        ],
        exam: {
          t: "कॉलेज एग्जाम उत्तर (English - 10 Marks): Role of IKS in Python",
          b: "<p><strong>Indian Knowledge System (IKS)</strong> bridges ancient Indian scientific traditions with modern Python computing: (1) <strong>Vedic Mathematics</strong> sutras reduce arithmetic steps for algorithmic optimization (e.g., fast multiplication &amp; squaring). (2) <strong>Panini's Ashtadhyayi</strong> defines rule-based formal grammar closely paralleling Backus-Naur Form (BNF) used in compilers and Natural Language Processing (NLP). (3) <strong>Sanskrit Computational Linguistics &amp; Manuscript Digitization</strong> use Python UTF-8 text processing, tokenization, and machine learning to preserve and translate ancient texts.</p>"
        }
      },
      {
        id: "iks-s2",
        h: "2. लैब प्रैक्टिकल #11: वैदिक गणित से तेज़ गुणा (Ekadhikena & Urdhva)",
        code: [
          {
            t: "lab11_vedic_multiply.py",
            s: `# 1) एकाधिकेन पूर्वेण: 5 पर खत्म होने वाली संख्या का वर्ग (जैसे 35^2)
# नियम: पहला अंक * (पहला अंक + 1) के आगे 25 चिपका दो!
def vedic_square_ending_5(n):
    k = n // 10
    return int(f"{k * (k + 1)}25")

# 2) ऊर्ध्व तिर्यग्भ्याम्: 2-अंकों का वैदिक गुणा (जैसे 23 * 41)
def vedic_mul_2digit(a, b):
    a1, a0 = a // 10, a % 10
    b1, b0 = b // 10, b % 10
    left = a1 * b1
    mid = a1 * b0 + a0 * b1
    right = a0 * b0
    # carry सँभालना
    carry, right = divmod(right, 10)
    mid += carry
    carry, mid = divmod(mid, 10)
    left += carry
    return left * 100 + mid * 10 + right

print("35^2 (वैदिक):", vedic_square_ending_5(35))
print("85^2 (वैदिक):", vedic_square_ending_5(85))
print("23 x 41 (वैदिक):", vedic_mul_2digit(23, 41))`,
            o: `35^2 (वैदिक): 1225
85^2 (वैदिक): 7225
23 x 41 (वैदिक): 943`
          }
        ]
      },
      {
        id: "iks-s3",
        h: "3. लैब प्रैक्टिकल #12: सरल NLP आधारित संस्कृत टेक्स्ट एनालाइज़र",
        code: [
          {
            t: "lab12_sanskrit_nlp.py",
            s: `# सरल संस्कृत श्लोक / वाक्य विश्लेषक (UTF-8)
text = "विद्या ददाति विनयं विनयाद् याति पात्रताम् विद्या धनं सर्वधनं प्रधानम्"

# 1. Tokenization (शब्द अलग करना)
tokens = text.split()
# 2. Word Frequency (किस शब्द की कितनी आवृत्ति)
freq = {}
for w in tokens:
    freq[w] = freq.get(w, 0) + 1

# 3. मात्रा (आ, इ, ई, उ, ऊ, ए, ऐ, ओ, औ) व हलंत (्) गिनती
matras = "ािीुूेैोौ"
matra_count = sum(1 for ch in text if ch in matras)
halant_count = text.count("्")

print("कुल शब्द (Tokens):", len(tokens))
print("अलग-अलग शब्द:", len(freq))
print("आवृत्ति (Freq):", freq)
print("मात्राएँ:", matra_count, "| हलंत चिह्न:", halant_count)`,
            o: `कुल शब्द (Tokens): 10
अलग-अलग शब्द: 9
आवृत्ति (Freq): {'विद्या': 2, 'ददाति': 1, 'विनयं': 1, 'विनयाद्': 1, 'याति': 1, 'पात्रताम्': 1, 'धनं': 1, 'सर्वधनं': 1, 'प्रधानम्': 1}
मात्राएँ: 14 | हलंत चिह्न: 8`
          }
        ]
      }
    ]
  },

  {
    id: "m1-pdf-additions",
    badge: "मॉड्यूल II–VI+",
    group: "M1 आधिकारिक सिलेबस (2025-26)",
    title: "इतिहास, IDE, Binary, os/sys, XML, Threading, GUI, MySQL & Web",
    short: "PDF के अतिरिक्त टॉपिक्स",
    time: "30 मिनट",
    summary: "आपकी M1 PDF में छूटे हुए हर एक खास टॉपिक: Python इतिहास, IDLE/Anaconda/Jupyter/VS Code, Bitwise & Docstring, Binary/pickle फ़ाइलें, os/sys मॉड्यूल, XML, Multithreading, Tkinter GUI, MySQL और Flask/Django परिचय!",
    sections: [
      {
        id: "m1a-hist",
        h: "1. Python का इतिहास और विकास क्रम + 4 Environments",
        table: {
          head: ["वर्ष / टूल", "महत्वपूर्ण मील का पत्थर / उपयोग"],
          rows: [
            ["1991 — Python 0.9.0", "Guido van Rossum द्वारा रिलीज़ (Functions, Classes, Exceptions शामिल)"],
            ["2000 — Python 2.0", "List Comprehension, Garbage Collection जुड़ा (2020 में बंद)"],
            ["2008 — Python 3.0", "Modern Python — Unicode/Hindi सपोर्ट, बेहतर <code>print()</code>"],
            ["IDLE", "Python के साथ मुफ़्त आने वाला हल्का डिफ़ॉल्ट एडिटर"],
            ["Anaconda &amp; Jupyter", "डेटा साइंस, NumPy/Pandas और नोटबुक-स्टाइल सेल कोडिंग के लिए बेस्ट"],
            ["VS Code", "प्रोफ़ेशनल वेब/Python/AI डेवलपमेंट के लिए सबसे लोकप्रिय एडिटर"]
          ]
        }
      },
      {
        id: "m1a-bitwise-bin",
        h: "2. Bitwise ऑपरेटर, Docstrings और Binary फ़ाइल (`pickle`)",
        code: [
          {
            t: "bitwise_pickle_os_sys.py",
            s: `# 1. Bitwise (बाइनरी 0/1 पर काम: 5 = 0101, 3 = 0011)
print("AND:", 5 & 3, "| OR:", 5 | 3, "| XOR:", 5 ^ 3, "| Shift:", 5 << 1)

# 2. Docstring & os/sys built-in modules (Module V)
import os, sys, pickle
def add(a, b):
    """दो संख्याओं का योग लौटाता है।"""
    return a + b
print("Docstring:", add.__doc__)
print("Current Folder:", os.getcwd())
print("Python Version:", sys.version.split()[0])

# 3. Binary file (wb / rb) using pickle (Module IV)
data = {"name": "Deepanshu", "course": "M1 Python"}
with open("record.bin", "wb") as f:
    pickle.dump(data, f)
with open("record.bin", "rb") as f:
    print("Binary Read:", pickle.load(f))`,
            o: `AND: 1 | OR: 7 | XOR: 6 | Shift: 10
Docstring: दो संख्याओं का योग लौटाता है।
Current Folder: D:\\python-duniya
Python Version: 3.12.x
Binary Read: {'name': 'Deepanshu', 'course': 'M1 Python'}`
          }
        ]
      },
      {
        id: "m1a-mod6",
        h: "3. मॉड्यूल VI: XML, Multithreading, Tkinter GUI, MySQL & Flask",
        code: [
          {
            t: "xml_thread_gui_web.py",
            s: `# 1. XML Parsing (xml.etree.ElementTree)
import xml.etree.ElementTree as ET
xml_str = "<student><name>Aarav</name><marks>91</marks></student>"
root = ET.fromstring(xml_str)
print("XML:", root.find("name").text, root.find("marks").text)

# 2. Multithreading (एक साथ कई काम चलाना)
import threading
def task(name):
    print(f"थ्रेड चल रहा है: {name}")
t1 = threading.Thread(target=task, args=("डाउनलोड",))
t2 = threading.Thread(target=task, args=("म्यूज़िक",))
t1.start(); t2.start(); t1.join(); t2.join()

# 3. Tkinter GUI (डेस्कटॉप विंडो ऐप - लैपटॉप पर चलाएँ)
# import tkinter as tk
# win = tk.Tk(); win.title("Deepanshu App")
# tk.Label(win, text="नमस्ते Python GUI!").pack()
# win.mainloop()

# 4. Flask Web App (वेबसाइट का 5-लाइन सर्वर)
# from flask import Flask
# app = Flask(__name__)
# @app.route("/")
# def home(): return "नमस्ते, Deepanshu Prajapati की साइट!"`,
            o: `XML: Aarav 91
थ्रेड चल रहा है: डाउनलोड
थ्रेड चल रहा है: म्यूज़िक`
          }
        ],
        table: {
          head: ["तकनीक", "किस काम आती है?"],
          rows: [
            ["<strong>XML vs JSON</strong>", "दोनों डेटा ट्रांसफ़र फ़ॉर्मेट हैं; JSON हल्का/आधुनिक है, XML टैग-आधारित है (<code>&lt;name&gt;</code>)"],
            ["<strong>Multithreading</strong>", "I/O काम (डाउनलोड, API) को एक साथ समानांतर चलाकर समय बचाती है"],
            ["<strong>Tkinter</strong>", "Python की इन-बिल्ट डेस्कटॉप GUI लाइब्रेरी (बटन, लेबल, फॉर्म)"],
            ["<strong>SQLite vs MySQL</strong>", "SQLite फ़ाइल-आधारित हल्का DB है; MySQL बड़े मल्टी-यूज़र सर्वर के लिए"],
            ["<strong>Flask vs Django</strong>", "Flask हल्का माइक्रो-फ्रेमवर्क है; Django पूरा 'batteries-included' बड़ा फ्रेमवर्क है"]
          ]
        }
      }
    ]
  },

  {
    id: "m1-practicals",
    badge: "लैब + एग्जाम",
    group: "M1 आधिकारिक सिलेबस (2025-26)",
    title: "आधिकारिक 12 Python प्रैक्टिकल & परीक्षा पैटर्न (M1)",
    short: "12 ऑफिशियल प्रैक्टिकल + पैटर्न",
    time: "35 मिनट",
    summary: "आपकी PDF (Page 5–8) में दिए गए सभी 12 Lab Practicals (क्रमानुसार 1 से 12) + 30 CCE / 70 UE परीक्षा पैटर्न और संदर्भ पुस्तकें!",
    sections: [
      {
        id: "m1p-meta",
        h: "1. आधिकारिक परीक्षा पैटर्न (Course Code: M1 / S2-COAP2T)",
        table: {
          head: ["विवरण", "जानकारी"],
          rows: [
            ["Credit Value", "Theory: 4 Credits + Practical: 2 Credits (कुल 60 Lectures, 30 Labs)"],
            ["कुल अंक (Max Marks)", "<strong>100</strong> (30 CCE आंतरिक + 70 University Exam) | Min Pass: <strong>35</strong>"],
            ["University Exam समय", "<strong>3 घंटे</strong> — Section A (Very Short), Section B (Short), Section C (Long)"],
            ["मुख्य संदर्भ पुस्तकें", "Python Crash Course (Eric Matthes) · Learning Python (Mark Lutz) · Automate the Boring Stuff (Al Sweigart) · John Zelle · Fluent Python (Luciano Ramalho) · Deep Learning with Python (François Chollet)"]
          ]
        }
      },
      {
        id: "m1p-1to10",
        h: "2. आधिकारिक प्रैक्टिकल #1 से #10 (प्रैक्टिकल #11 और #12 मॉड्यूल I में हैं!)",
        code: [
          {
            t: "m1_practicals_1_to_6.py",
            s: `# Practical 1: नाम, उम्र और कोर्स इनपुट लेकर प्रिंट करो
name, age, course = "दीपांशु", 19, "B.Sc. CA"
print(f"Name: {name}, Age: {age}, Course: {course}")

# Practical 2: Celsius <-> Fahrenheit रूपांतरण
c = 37
f = (c * 9/5) + 32
print(f"{c}°C = {f}°F | {f}°F = {(f - 32) * 5/9:.1f}°C")

# Practical 3: Even या Odd चेक
n = 14
print(n, "सम (Even)" if n % 2 == 0 else "विषम (Odd)")

# Practical 4: Recursion से Factorial
def fact(k): return 1 if k <= 1 else k * fact(k - 1)
print("5! =", fact(5))

# Practical 5: List में जोड़ना, हटाना, अपडेट करना
lst = [10, 20, 30]
lst.append(40); lst[1] = 25; lst.remove(30)
print("Updated List:", lst)

# Practical 6: Text file लिखना और पढ़ना
with open("sample.txt", "w", encoding="utf-8") as fp:
    fp.write("M1 Python Practical File")
with open("sample.txt", "r", encoding="utf-8") as fp:
    print("File Data:", fp.read())`,
            o: `Name: दीपांशु, Age: 19, Course: B.Sc. CA
37°C = 98.6°F | 98.6°F = 37.0°C
14 सम (Even)
5! = 120
Updated List: [10, 25, 40]
File Data: M1 Python Practical File`
          },
          {
            t: "m1_practicals_7_to_10.py",
            s: `# Practical 7: Student class (name, roll, marks + display)
class Student:
    def __init__(self, name, roll, marks):
        self.name, self.roll, self.marks = name, roll, marks
    def display(self):
        print(f"Roll {self.roll}: {self.name} - {self.marks} marks")
Student("दीपांशु", 101, 91).display()

# Practical 8: Single और Multiple Inheritance
class A:
    def show_a(self): print("Parent A")
class B:
    def show_b(self): print("Parent B")
class C(A, B):   # Multiple inheritance
    pass
obj = C(); obj.show_a(); obj.show_b()

# Practical 9: Matplotlib Bar Chart (लैपटॉप पर चलाएँ)
# import matplotlib.pyplot as plt
# plt.bar(["Python","OS","Maths"], [88, 84, 79]); plt.title("Marks"); plt.show()

# Practical 10: Pandas dataset mean, median, std (pip install pandas)
# import pandas as pd
# df = pd.DataFrame({"Marks": [70, 82, 88, 91, 95]})
# print("Mean:", df["Marks"].mean(), "Median:", df["Marks"].median(), "Std:", df["Marks"].std())`,
            o: `Roll 101: दीपांशु - 91 marks
Parent A
Parent B`
          }
        ]
      }
    ]
  }
];
