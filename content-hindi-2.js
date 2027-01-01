/* ============================================================
   पायथन दुनिया — Units 6 to 12, Projects, Exam Zone,
   Quiz Bank (20 Hindi MCQs), Error Doctor & Starter Scripts
   ZERO external links! 100% self-contained!
   ============================================================ */

window.HINDI_UNITS_2 = [
  {
    id: "u6",
    badge: "अध्याय 6",
    group: "मुख्य Python (एग्जाम की जान)",
    title: "फंक्शन (Functions), Lambda और Recursion",
    short: "Functions & Recursion",
    time: "28 मिनट",
    summary: "एक ही कोड बार-बार लिखना बंद! जादुई जूस मिक्सर कार्टून से समझिए def, return बनाम print, *args/**kwargs, lambda, और Recursion (मटर्योष्का गुड़िया नियम)।",
    sections: [
      {
        id: "u6-s1",
        h: "1. फंक्शन मतलब जादुई जूस मिक्सर!",
        cartoon: "mixer",
        caption: "कार्टून समझो: मिक्सर एक बार बना दो। आम डालो → मैंगो शेक। टमाटर डालो → चटनी! यही 'DRY' (Don't Repeat Yourself) नियम है।",
        code: [
          {
            t: "functions.py",
            s: `def bill_with_gst(price, rate=18):
    gst = price * rate / 100
    return price + gst

print("बिल 1:", bill_with_gst(1000))
print("बिल 2:", bill_with_gst(500, rate=5))

# Recursion: फैक्टोरियल (5! = 5*4*3*2*1)
def factorial(n):
    if n <= 1:          # Base Case (रुकने की शर्त!)
        return 1
    return n * factorial(n - 1)

print("5! =", factorial(5))

# 1-लाइन बिना नाम का फंक्शन: lambda
square = lambda x: x ** 2
print("7 का वर्ग:", square(7))`,
            o: `बिल 1: 1180.0
बिल 2: 525.0
5! = 120
7 का वर्ग: 49`
          }
        ],
        warn: {
          t: "print बनाम return का बड़ा अंतर",
          d: "<strong>print()</strong> सिर्फ़ स्क्रीन पर दिखाता है (हाथ में कुछ नहीं देता, मान <code>None</code> होता है)। <strong>return</strong> वैल्यू को वापस देता है ताकि आप उसे वेरिएबल में सेव करके आगे इस्तेमाल कर सकें!"
        }
      },
      {
        id: "u6-s2",
        h: "2. Scope (LEGB नियम) और *args / **kwargs",
        bullets: [
          "<strong>*args:</strong> जितने चाहो उतने नंबर भेजो (Tuple बनता है) — जैसे <code>def total(*nums): return sum(nums)</code>।",
          "<strong>**kwargs:</strong> जितने चाहो उतने <code>key=value</code> भेजो (Dictionary बनता है)।",
          "<strong>LEGB खोज क्रम:</strong> Python किसी वेरिएबल को पहले <strong>L</strong>ocal (कमरे में) → <strong>E</strong>nclosing → <strong>G</strong>lobal (मोहल्ले में) → <strong>B</strong>uilt-in (<code>len</code>) में ढूँढता है।"
        ]
      }
    ]
  },

  {
    id: "u7",
    badge: "अध्याय 7",
    group: "मुख्य Python (एग्जाम की जान)",
    title: "मॉड्यूल और फ़ाइल हैंडलिंग (File & JSON)",
    short: "Modules & File Handling",
    time: "24 मिनट",
    summary: "RAM के उड़ते डेटा को हार्ड डिस्क लॉकर में हमेशा के लिए सेव करो! math, random, datetime मॉड्यूल, फ़ाइल मोड (r/w/a), 'with' की सुरक्षा और JSON फ़ाइल हैंडलिंग।",
    sections: [
      {
        id: "u7-s1",
        h: "1. RAM बनाम फ़ाइल लॉकर",
        cartoon: "locker",
        caption: "कार्टून समझो: वेरिएबल RAM के बादल में रहते हैं — प्रोग्राम बंद होते ही उड़ जाते हैं! फाइल लॉकर में लिखोगे तो अगले साल भी मिलेगा।",
        table: {
          head: ["मोड", "मतलब", "खास बात"],
          rows: [
            ["<code>\"r\"</code>", "पढ़ना (Read)", "डिफ़ॉल्ट मोड; फ़ाइल न हो तो एरर"],
            ["<code>\"w\"</code>", "लिखना (Write)", "पुराना डेटा मिटाकर नया लिखता है!"],
            ["<code>\"a\"</code>", "जोड़ना (Append)", "पुराना सुरक्षित रखकर आखिर में जोड़ता है"],
            ["<code>\"rb\" / \"wb\"</code>", "बाइनरी मोड", "फ़ोटो, ऑडियो, PDF के लिए"]
          ]
        },
        code: [
          {
            t: "file_and_json.py",
            s: `# हमेशा 'with' लिखो — फ़ाइल अपने आप बंद हो जाती है!
with open("diary.txt", "w", encoding="utf-8") as f:
    f.write("दिन 1: Python शुरू किया\\n")

with open("diary.txt", "a", encoding="utf-8") as f:
    f.write("दिन 2: फ़ाइल हैंडलिंग सीख ली!\\n")

with open("diary.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
            o: `दिन 1: Python शुरू किया
दिन 2: फ़ाइल हैंडलिंग सीख ली!`
          }
        ]
      }
    ]
  },

  {
    id: "u8",
    badge: "अध्याय 8",
    group: "मुख्य Python (एग्जाम की जान)",
    title: "एरर और Exception Handling (सुरक्षा जाल)",
    short: "Exceptions & Safety Net",
    time: "20 मिनट",
    summary: "लाल रंग के एरर मैसेज से डरना बंद! सर्कस सेफ्टी नेट कार्टून से समझें try, except, else, finally — ताकि आपका प्रोग्राम कभी क्रैश न हो!",
    sections: [
      {
        id: "u8-s1",
        h: "1. try / except / else / finally कार्टून",
        cartoon: "safetyNet",
        caption: "कार्टून समझो: जोखिम वाला काम try में करो; अगर गलती हुई तो except का सेफ्टी नेट क्रैश होने से बचा लेगा!",
        code: [
          {
            t: "safe_division.py",
            s: `try:
    b = 0
    print(100 / b)
except ZeroDivisionError:
    print("भाई, ज़ीरो से भाग नहीं हो सकता!")
except ValueError:
    print("सिर्फ़ संख्या लिखो!")
else:
    print("कोई एरर नहीं आया — बढ़िया!")
finally:
    print("सफ़ाई पूरी — यह हमेशा चलता है।")`,
            o: `भाई, ज़ीरो से भाग नहीं हो सकता!
सफ़ाई पूरी — यह हमेशा चलता है।`
          }
        ],
        tip: {
          t: "10 सबसे आम लाल एरर का आसान इलाज!",
          d: "ऊपर <strong>\"कोड टूल्स\"</strong> → <strong>\"एरर डॉक्टर\"</strong> टैब में हर एरर का कार्टून जैसा आसान हिंदी मतलब और ठीक किया हुआ कोड देखें!"
        }
      }
    ]
  },

  {
    id: "u9",
    badge: "अध्याय 9",
    group: "एडवांस व कॉलेज स्पेशल",
    title: "OOPs (Object-Oriented Programming) — 4 पिलर्स",
    short: "OOPs के 4 पिलर्स",
    time: "36 मिनट",
    summary: "कॉलेज परीक्षा और नौकरी इंटरव्यू का सबसे ज़रूरी अध्याय! नक्शा (Class) बनाम असली घर (Object), __init__, self और OOP के चारों पिलर्स एक यादगार कॉमिक के साथ।",
    sections: [
      {
        id: "u9-s1",
        h: "1. Class और Object का असली मतलब",
        story: {
          t: "घर का नक्शा (Blueprint) vs असली घर",
          d: "इंजीनियर का कागज़ी नक्शा = <strong>Class</strong>। उस एक नक्शे से बने 10 असली घर = <strong>Objects</strong>! हर घर का रंग और पता अलग हो सकता है। <strong><code>__init__</code></strong> नया घर बनते ही चलने वाला ऑटोमैटिक फंक्शन है और <strong><code>self</code></strong> का मतलब है <em>\"यह वाला खुद का ऑब्जेक्ट\"</em>।"
        },
        cartoon: "oopComic",
        caption: "यह 4-पैनल कॉमिक याद कर ली तो एग्जाम में OOP के पूरे नंबर पक्के!",
        code: [
          {
            t: "oop_4_pillars.py",
            s: `class BankAccount:
    def __init__(self, owner, bal):
        self.owner = owner
        self.__bal = bal          # Encapsulation (प्राइवेट डेटा)

    def deposit(self, amt):
        self.__bal += amt

    def balance(self):
        return self.__bal

class SavingAccount(BankAccount): # Inheritance (विरासत)
    def kind(self):
        return "बचत खाता"

class CurrentAccount(BankAccount):
    def kind(self):               # Polymorphism (एक नाम, अलग रूप)
        return "चालू खाता"

a1 = SavingAccount("करण", 5000)
a1.deposit(1500)
print(a1.owner, a1.kind(), "बैलेंस:", a1.balance())`,
            o: `करण बचत खाता बैलेंस: 6500`
          }
        ],
        exam: {
          t: "कॉलेज एग्जाम उत्तर (English - 10 Marks): 4 Pillars of OOP",
          b: "<ol><li><strong>Encapsulation:</strong> Wrapping data and methods together and restricting direct access (e.g., <code>__balance</code>).</li><li><strong>Inheritance:</strong> Child class acquires properties/methods of parent class promoting reuse.</li><li><strong>Polymorphism:</strong> Same method name behaving differently across classes (method overriding / duck typing).</li><li><strong>Abstraction:</strong> Hiding complex internal logic and exposing only essential interface (using <code>abc</code> module).</li></ol>"
        }
      }
    ]
  },

  {
    id: "u10",
    badge: "अध्याय 10",
    group: "एडवांस व कॉलेज स्पेशल",
    title: "एडवांस Python + डेटा लाइब्रेरीज़ (NumPy, Pandas)",
    short: "Generators, Regex, Data",
    time: "24 मिनट",
    summary: "नेटफ्लिक्स स्ट्रीमिंग (Generators), गिफ्ट रैपर (Decorators), Regex पैटर्न खोज, और B.Tech/BCA के Unit-5 में आने वाली NumPy, Pandas व SQLite की आसान झलक।",
    sections: [
      {
        id: "u10-s1",
        h: "1. Generator (`yield`) और Decorator (`@wrap`)",
        cartoon: "streamGift",
        caption: "कार्टून समझो: yield एक बार में सारी RAM भरने के बजाय थोड़ा-थोड़ा डेटा देता है; Decorator पुराने फंक्शन पर बिना उसे तोड़े नया कवर चढ़ा देता है!",
        code: [
          {
            t: "gen_dec_regex.py",
            s: `# Generator
def count_down(n):
    while n > 0:
        yield n
        n -= 1

print("काउंटडाउन:", list(count_down(5)))

# Regex से मोबाइल नंबर निकालना
import re
msg = "मेरा नंबर 9876543210 है और ऑफिस 9123456789"
print("मिले नंबर:", re.findall(r"\\b\\d{10}\\b", msg))`,
            o: `काउंटडाउन: [5, 4, 3, 2, 1]
मिले नंबर: ['9876543210', '9123456789']`
          }
        ],
        bullets: [
          "<strong>NumPy:</strong> बिजली जैसी तेज़ गणितीय Arrays — <code>np.array([1,2,3]) * 2</code> = <code>[2 4 6]</code>।",
          "<strong>Pandas:</strong> Python का सुपर-एक्सेल (DataFrame) — हज़ारों रो फिल्टर/सॉर्ट सेकंडों में।",
          "<strong>Matplotlib:</strong> सुंदर बार चार्ट, लाइन ग्राफ़ और पाई चार्ट।",
          "<strong>SQLite3:</strong> Python में पहले से मौजूद मुफ़्त डेटाबेस (कोई अलग सेटअप नहीं)!"
        ]
      }
    ]
  },

  {
    id: "u11",
    badge: "अध्याय 11",
    group: "प्रैक्टिस और एग्जाम ज़ोन",
    title: "4 मिनी प्रोजेक्ट्स + 10 कॉलेज प्रैक्टिकल प्रोग्राम",
    short: "प्रोजेक्ट्स & प्रैक्टिकल",
    time: "35 मिनट",
    summary: "असली आत्मविश्वास तभी आता है जब आप खुद के प्रोग्राम चलाते हैं! ये सभी प्रोजेक्ट और प्रैक्टिकल 'कोड टूल्स' में ले जाकर तुरंत एडिट और शेयर कर सकते हैं।",
    sections: [
      {
        id: "u11-s1",
        h: "1. कॉलेज रिपोर्ट कार्ड & CGPA एनालाइज़र",
        code: [
          {
            t: "cgpa_analyzer.py",
            s: `subjects = ["Python", "Maths", "DBMS", "English", "DSA"]
scores = [88, 76, 91, 82, 79]
total = sum(scores)
pct = total / len(scores)
cgpa = pct / 9.5

for i in range(len(subjects)):
    bar = "#" * (scores[i] // 10)
    print(f"{subjects[i]}: {scores[i]}  {bar}")
print(f"कुल: {total}/500 | प्रतिशत: {pct:.2f}% | CGPA: {cgpa:.2f}")`,
            o: `Python: 88  ########
Maths: 76  #######
DBMS: 91  #########
English: 82  ########
DSA: 79  #######
कुल: 416/500 | प्रतिशत: 83.20% | CGPA: 8.76`
          }
        ]
      },
      {
        id: "u11-s2",
        h: "2. क्लासिक कॉलेज लैब पैक (Armstrong, Fibonacci, GCD, Bubble Sort)",
        code: [
          {
            t: "college_labs.py",
            s: `# 1. Armstrong संख्या (153 = 1^3 + 5^3 + 3^3)
n = 153
d = [int(ch) for ch in str(n)]
print("Armstrong?", sum(x ** len(d) for x in d) == n)

# 2. Fibonacci श्रृंखला
a, b = 0, 1
fib = []
for _ in range(7):
    fib.append(a)
    a, b = b, a + b
print("Fibonacci:", fib)

# 3. GCD (म.स.प.)
x, y = 48, 18
while y:
    x, y = y, x % y
print("GCD(48, 18):", x)

# 4. Bubble Sort
arr = [64, 25, 12, 22, 11]
for i in range(len(arr)):
    for j in range(len(arr) - i - 1):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]
print("Sorted:", arr)`,
            o: `Armstrong? True
Fibonacci: [0, 1, 1, 2, 3, 5, 8]
GCD(48, 18): 6
Sorted: [11, 12, 22, 25, 64]`
          }
        ]
      }
    ]
  },

  {
    id: "u12",
    badge: "अध्याय 12",
    group: "प्रैक्टिस और एग्जाम ज़ोन",
    title: "एग्जाम की रात का चीट-शीट & वाइवा सवाल",
    short: "चीट-शीट & वाइवा",
    time: "15 मिनट",
    summary: "परीक्षा से 1 घंटे पहले सिर्फ़ यह एक पन्ना दोहरा लो — सबसे ज़्यादा पूछे जाने वाले वाइवा सवाल और 10-लाइन सिंटैक्स सार!",
    sections: [
      {
        id: "u12-s1",
        h: "1. टॉप 10 वाइवा सवाल और स्मार्ट जवाब",
        table: {
          head: ["सवाल", "सीधा जवाब"],
          rows: [
            ["Python किसने और कब बनाया?", "Guido van Rossum, 1991 (कॉमेडी शो 'Monty Python' के नाम पर)।"],
            ["Mutable vs Immutable?", "Mutable: <code>list, dict, set</code> · Immutable: <code>int, float, str, tuple</code>।"],
            ["<code>is</code> vs <code>==</code>?", "<code>==</code> मान (value) की तुलना · <code>is</code> मेमोरी पते (object identity) की तुलना।"],
            ["<code>/</code> vs <code>//</code>?", "<code>/</code> दशमलव भाग (float) · <code>//</code> पूर्ण संख्या भाग (floor)।"],
            ["<code>pass</code> vs <code>continue</code>?", "<code>pass</code> कुछ नहीं करता · <code>continue</code> चालू चक्कर छोड़कर अगला चलाता है।"],
            ["<code>__init__</code> क्या है?", "ऑब्जेक्ट बनते ही अपने आप चलने वाला Constructor मेथड।"],
            ["<code>self</code> क्या है?", "वर्तमान ऑब्जेक्ट को दर्शाने वाला नाम (keyword नहीं, convention है)।"],
            ["खाली Set कैसे बनाएँ?", "<code>set()</code> (क्योंकि <code>{}</code> खाली Dictionary बनाता है!)।"],
            ["<code>try-finally</code> में <code>finally</code> कब चलता है?", "हर हालत में — एरर आए या न आए!"],
            ["PEP 8 क्या है?", "साफ़ और सुंदर Python कोड लिखने की आधिकारिक गाइड (4 स्पेस, snake_case)।"]
          ]
        }
      }
    ]
  }
];

window.HINDI_ERRORS = [
  { name: "IndentationError", why: "आपने लाइन के आगे स्पेस/Tab गलत दिया है।", story: "कॉपी में हाशिये (margin) के बाहर-अंदर लिख दिया तो Python समझ नहीं पाया कौनसी लाइन अंदर है!", bad: "if 5 > 2:\nprint(\"Yes\")", good: "if 5 > 2:\n    print(\"Yes\")" },
  { name: "SyntaxError", why: "ग्रामर की गलती — कोलन (:), ब्रैकेट या कोट्स छूटा है।", story: "वाक्य पूरा लिखे बिना ही रुक गए — प्रोग्राम शुरू भी नहीं होता!", bad: "if x == 10\n    print(\"Ten\")", good: "if x == 10:\n    print(\"Ten\")" },
  { name: "NameError", why: "ऐसा वेरिएबल नाम लिखा जो बना ही नहीं (या स्पेलिंग गलत है)।", story: "क्लास में 'रोहन' की जगह 'रोहान' को बुला लिया!", bad: "marks = 80\nprint(mark)", good: "marks = 80\nprint(marks)" },
  { name: "TypeError", why: "दो अलग-अलग बेमेल टाइप को जोड़ने की कोशिश की।", story: "चावल में स्क्रूड्राइवर जोड़ने जैसी बात!", bad: "age = 19\nprint(\"Age: \" + age)", good: "age = 19\nprint(f\"Age: {age}\")" },
  { name: "ValueError", why: "टाइप सही है, पर अंदर लिखा मान (value) गलत है।", story: "उम्र वाले डिब्बे में 19 की जगह \"abc\" लिख दिया!", bad: "n = int(\"hello\")", good: "n = int(\"42\")" },
  { name: "IndexError", why: "List/String में जितने आइटम हैं उससे बड़ा नंबर माँगा।", story: "3 डिब्बों की ट्रेन में 5वाँ डिब्बा ढूँढना!", bad: "a = [10, 20, 30]\nprint(a[3])", good: "a = [10, 20, 30]\nprint(a[2])" },
  { name: "KeyError", why: "Dictionary में ऐसी key माँगी जो मौजूद नहीं है।", story: "फ़ोनबुक में उस दोस्त का नंबर ढूँढना जो सेव ही नहीं!", bad: "d = {\"name\": \"Ram\"}\nprint(d[\"age\"])", good: "d = {\"name\": \"Ram\"}\nprint(d.get(\"age\", \"N/A\"))" },
  { name: "ZeroDivisionError", why: "किसी संख्या को 0 से भाग दे दिया।", story: "10 लड्डू 0 लोगों में नहीं बाँटे जा सकते!", bad: "print(10 / 0)", good: "if b != 0:\n    print(10 / b)" },
  { name: "FileNotFoundError", why: "जिस फ़ाइल को खोलना चाहा वह उस फोल्डर में नहीं है।", story: "बैग में कॉपी ढूँढी, पर कॉपी घर पर छूट गई!", bad: "open(\"notes.txt\", \"r\")", good: "with open(\"notes.txt\", \"w\") as f:\n    f.write(\"Hi\")" },
  { name: "AttributeError", why: "इस डेटा टाइप के पास वह मेथड है ही नहीं।", story: "कैलकुलेटर से चाय बनाने को कहना!", bad: "x = 123\nx.upper()", good: "x = \"123\"\nx.upper()" }
];

window.HINDI_QUIZ = [
  { q: "Python भाषा किसने और कब बनाई?", opts: ["Guido van Rossum, 1991", "Bill Gates, 1995", "James Gosling, 1990", "Dennis Ritchie, 1972"], ans: 0, exp: "1991 में Guido van Rossum ने कॉमेडी शो 'Monty Python' पर नाम रखा।" },
  { q: "Python फ़ाइल का एक्सटेंशन क्या होता है?", opts: [".pt", ".py", ".python", ".txt"], ans: 1, exp: "सभी Python स्क्रिप्ट `.py` से सेव होती हैं।" },
  { q: "input() हमेशा कौनसा डेटा टाइप लौटाता है?", opts: ["int", "float", "str", "bool"], ans: 2, exp: "नंबर चाहिए तो int(input()) लगाना ज़रूरी है!" },
  { q: "इनमें से कौनसा वेरिएबल नाम गलत है?", opts: ["_score", "rank1", "1rank", "my_age"], ans: 2, exp: "वेरिएबल नाम कभी नंबर से शुरू नहीं हो सकता।" },
  { q: "7 // 2 का आउटपुट क्या होगा?", opts: ["3.5", "3", "1", "4"], ans: 1, exp: "पिज़्ज़ा नियम: // सिर्फ़ पूरी-पूरी स्लाइस (3) देता है!" },
  { q: "7 % 2 का आउटपुट क्या होगा?", opts: ["3.5", "3", "1", "0"], ans: 2, exp: "% शेषफल (बची हुई स्लाइस = 1) बताता है।" },
  { q: "range(1, 5) में कौनसे नंबर बनते हैं?", opts: ["1,2,3,4,5", "0,1,2,3,4", "1,2,3,4", "2,3,4,5"], ans: 2, exp: "आखिरी नंबर 5 शामिल नहीं होता!" },
  { q: "s = 'PYTHON' हो तो s[-1] क्या होगा?", opts: ["P", "Y", "N", "Error"], ans: 2, exp: "मेट्रो नियम: पीछे से पहला डिब्बा (-1) हमेशा आखिरी अक्षर होता है।" },
  { q: "String को 1 लाइन में उल्टा करने का कोड?", opts: ["s.flip()", "s[::-1]", "s.rev()", "s[-1]"], ans: 1, exp: "Step -1 देने से पूरी स्ट्रिंग उल्टी हो जाती है!" },
  { q: "खाली Set कैसे बनाते हैं?", opts: ["{}", "[]", "set()", "()"], ans: 2, exp: "`{}` खाली Dictionary बनाता है — खाली Set के लिए `set()` लिखो।" },
  { q: "कौनसा डेटा स्ट्रक्चर लॉक (Immutable) होता है?", opts: ["List", "Tuple", "Set", "Dictionary"], ans: 1, exp: "Tuple `( )` आधार कार्ड जैसा लॉक होता है — बदल नहीं सकते!" },
  { q: "Dictionary में बिना KeyError के मान निकालने का सुरक्षित तरीका?", opts: ["d.get(k)", "d.open(k)", "d.find(k)", "d.take(k)"], ans: 0, exp: "`.get()` key न मिलने पर क्रैश नहीं करता।" },
  { q: "लूप को बीच में तुरंत बंद करने का कीवर्ड?", opts: ["stop", "continue", "break", "pass"], ans: 2, exp: "`break` लूप को तुरंत तोड़ देता है।" },
  { q: "फंक्शन से मान वापस पाने के लिए क्या लिखते हैं?", opts: ["print", "return", "give", "send"], ans: 1, exp: "`return` मान को वापस लौटाता है ताकि आगे उपयोग हो सके।" },
  { q: "Recursion में रुकने वाली शर्त को क्या कहते हैं?", opts: ["Stop Line", "Base Case", "Loop End", "Exit Call"], ans: 1, exp: "Base Case नहीं लिखा तो RecursionError आ जाएगा!" },
  { q: "फ़ाइल में पुराना डेटा बचाकर नया जोड़ने का मोड?", opts: ["\"r\"", "\"w\"", "\"a\"", "\"x\""], ans: 2, exp: "`\"a\"` (append) पुराना डेटा सुरक्षित रखता है।" },
  { q: "try-except में कौनसा ब्लॉक हमेशा चलता है?", opts: ["try", "except", "else", "finally"], ans: 3, exp: "`finally` हर हाल में चलता है।" },
  { q: "ऑब्जेक्ट बनते ही कौनसा मेथड अपने आप चलता है?", opts: ["__start__", "__init__", "__open__", "__new__"], ans: 1, exp: "`__init__` Python का Constructor मेथड है।" },
  { q: "कार का स्टीयरिंग दिखाना पर इंजन छिपाना — कौनसा OOP पिलर?", opts: ["Inheritance", "Abstraction", "Polymorphism", "Encapsulation"], ans: 1, exp: "जटिलता छिपाकर आसान इंटरफ़ेस देना Abstraction है।" },
  { q: "थोड़ा-थोड़ा डेटा (नेटफ्लिक्स की तरह) देने वाला कीवर्ड?", opts: ["return", "yield", "break", "next"], ans: 1, exp: "`yield` से Generator बनता है जो RAM बचाता है।" }
];

window.DEFAULT_USER_SCRIPTS = [
  {
    id: "sc-1",
    name: "नमस्ते और वेरिएबल.py",
    code: `# अपना पहला कोड बदलकर चलाओ!
name = "दोस्त"
age = 19
print(f"नमस्ते {name}! तुम {age} साल के हो।")
print("अगले साल उम्र:", age + 1)`
  },
  {
    id: "sc-2",
    name: "पहाड़ा जनरेटर.py",
    code: `# किसी भी नंबर का पहाड़ा (Table) बनाओ
num = 7
print(f"=== {num} का पहाड़ा ===")
for i in range(1, 11):
    print(f"{num} x {i} = {num * i}")`
  },
  {
    id: "sc-3",
    name: "पिज़्ज़ा हिसाब.py",
    code: `slices = 7
friends = 2
print("दशमलव भाग (/):", slices / friends)
print("पूरी स्लाइस (//):", slices // friends)
print("बची स्लाइस (%):", slices % friends)`
  },
  {
    id: "sc-4",
    name: "ग्रेड चेकर.py",
    code: `marks = 82
if marks >= 90:
    print("टॉपर! A+")
elif marks >= 75:
    print("बहुत बढ़िया! A")
elif marks >= 40:
    print("पास हो गए!")
else:
    print("दोबारा प्रयास करो!")`
  }
];
