/* ============================================================
   पायथन दुनिया — Units 0 to 5 (आसान हिंदी + पूरी डिटेल)
   ZERO external links! 100% self-contained!
   ============================================================ */

window.HINDI_UNITS_1 = [
  {
    id: "u0",
    badge: "अध्याय 0",
    group: "शुरुआत (बिल्कुल ज़ीरो से)",
    title: "Python क्या है? (बिल्कुल शुरू से)",
    short: "Python क्या है?",
    time: "15 मिनट",
    summary: "अगर आपको कोडिंग का 'क' भी नहीं आता, तो घबराइए मत! इस अध्याय में हम जानेंगे कि कंप्यूटर कैसे सोचता है, प्रोग्रामिंग क्या होती है, Python का असली मतलब क्या है, और अपना पहला प्रोग्राम कैसे चलाएँ।",
    sections: [
      {
        id: "u0-s1",
        h: "1. कंप्यूटर और प्रोग्रामिंग का असली मतलब क्या है?",
        cartoon: "chaiRecipe",
        caption: "कार्टून समझो: जैसे आप किसी को चाय बनाने की स्टेप-बाय-स्टेप रेसिपी देते हैं, वैसे ही कंप्यूटर को स्टेप-बाय-स्टेप निर्देश देना 'प्रोग्रामिंग' है!",
        p: [
          "कंप्यूटर अपने आप कोई होशियार दिमाग नहीं रखता। वह सिर्फ़ एक बहुत तेज़ आज्ञाकारी दोस्त है, जो वही करता है जो आप उसे लिखकर बताते हैं। लेकिन समस्या यह है कि कंप्यूटर हिंदी या इंग्लिश सीधे नहीं समझता — वह सिर्फ़ <strong>0 और 1 (Binary)</strong> समझता है।",
          "<strong>प्रोग्रामिंग भाषा (Programming Language)</strong> एक पुल (Bridge) है, जो हमारी आसान अंग्रेज़ी जैसी भाषा को कंप्यूटर के समझने लायक 0 और 1 में बदलती है।",
          "<strong>Python</strong> दुनिया की सबसे आसान और सबसे लोकप्रिय प्रोग्रामिंग भाषा है। इसे <strong>Guido van Rossum</strong> ने <strong>1991</strong> में बनाया था।"
        ],
        story: {
          t: "रोचक तथ्य: Python का नाम साँप पर नहीं है!",
          d: "ज़्यादातर लोग सोचते हैं कि Python एक अजगर (साँप) के नाम पर है। सच यह है कि Guido van Rossum को ब्रिटिश कॉमेडी टीवी शो <em>\"Monty Python's Flying Circus\"</em> बहुत पसंद था — उसी शो के नाम पर उन्होंने इस भाषा का नाम Python रख दिया!"
        },
        table: {
          head: ["भाषा", "सिर्फ 'नमस्ते' प्रिंट करने का कोड", "कैसा लगता है?"],
          rows: [
            ["C भाषा", "<code>#include &lt;stdio.h&gt;<br>int main(){ printf(\"Namaste\"); }</code>", "लंबा और ब्रैकेट/सेमीकोलन वाला"],
            ["Java", "<code>class A { public static void main(String[] a){ System.out.println(\"Namaste\"); } }</code>", "शुरुआत में बहुत कठिन लगता है"],
            ["Python", "<code>print(\"Namaste\")</code>", "सिर्फ़ 1 लाइन! बिल्कुल आसान!"]
          ]
        },
        exam: {
          t: "कॉलेज एग्जाम उत्तर (English - 5 Marks): Features of Python",
          b: "<p><strong>Python</strong> is a high-level, interpreted, dynamically typed, general-purpose programming language created by Guido van Rossum (1991). Key features: (1) Simple English-like syntax, (2) Easy to learn &amp; debug, (3) Cross-platform (Windows/Mac/Linux), (4) Huge standard library (Batteries Included), (5) Supports OOP, functional &amp; procedural styles.</p>"
        }
      },
      {
        id: "u0-s2",
        h: "2. Python कंप्यूटर के अंदर कैसे चलता है? (Interpreted & Bytecode)",
        p: [
          "आप जो फ़ाइल बनाते हैं उसका नाम <code>hello.py</code> होता है (अंत में <code>.py</code> ज़रूरी है)। जब आप उसे Run करते हैं तो 3 तेज़ कदम होते हैं:"
        ],
        bullets: [
          "<strong>कदम 1 — Source Code (.py):</strong> आपका लिखा आसान इंग्लिश कोड।",
          "<strong>कदम 2 — Bytecode (.pyc):</strong> Python चुपचाप आपके कोड की जाँच करके उसे छोटे मध्यवर्ती कोड (Bytecode) में बदल देता है।",
          "<strong>कदम 3 — PVM (Python Virtual Machine):</strong> PVM उस Bytecode को एक-एक लाइन पढ़कर कंप्यूटर स्क्रीन पर आउटपुट दिखा देता है।"
        ],
        tip: {
          t: "सीक्रेट याद रखो (Viva में पूछा जाता है!)",
          d: "Python को सामान्यतः <strong>Interpreted Language</strong> कहते हैं क्योंकि यह कोड को एक-एक लाइन चलाता है — इसलिए गलती (Error) ढूँढना बेहद आसान होता है।"
        }
      },
      {
        id: "u0-s3",
        h: "3. Python कहाँ-कहाँ काम आता है?",
        bullets: [
          "<strong>AI और Machine Learning:</strong> चैटबॉट, फेस लॉक, आवाज़ पहचानना।",
          "<strong>Data Science:</strong> क्रिकेट आँकड़े, ग्राफ़, रिपोर्ट और बड़े डेटा का विश्लेषण।",
          "<strong>वेबसाइट और ऐप्स:</strong> Instagram, YouTube और कई बड़ी वेबसाइट्स का बैकएंड।",
          "<strong>ऑटोमेशन:</strong> एक बटन से हज़ारों फ़ाइलों के नाम बदलना, Excel/PDF बनाना।",
          "<strong>कॉलेज सब्जेक्ट:</strong> B.Tech, BCA, B.Sc CS/IT और डिप्लोमा में अनिवार्य!"
        ]
      },
      {
        id: "u0-s4",
        h: "4. अपना पहला Python प्रोग्राम (और मोबाइल/लैपटॉप टिप)",
        code: [
          {
            t: "mera_pehla_program.py",
            s: `# '#' के बाद की लाइन Comment होती है — Python इसे नहीं पढ़ता!
print("नमस्ते दुनिया!")
print("आज से मैं Python सीख रहा हूँ!")
print(10 + 25)`,
            o: `नमस्ते दुनिया!
आज से मैं Python सीख रहा हूँ!
35`
          }
        ],
        warn: {
          t: "Windows इंस्टॉल करते समय सबसे बड़ी गलती!",
          d: "जब भी लैपटॉप पर Python इंस्टॉल करें, नीचे दिखने वाला छोटा बॉक्स <strong>\"Add python.exe to PATH\"</strong> ज़रूर टिक करें! मोबाइल पर पढ़ने के लिए कोई भी ऑफलाइन Python ऐप (जैसे Pydroid) उपयोग कर सकते हैं — या इसी वेबसाइट के ऊपर <strong>\"कोड टूल्स\"</strong> बटन दबाकर अभी तुरंत चलाइए!"
        }
      }
    ]
  },

  {
    id: "u1",
    badge: "अध्याय 1",
    group: "शुरुआत (बिल्कुल ज़ीरो से)",
    title: "वेरिएबल (Variables), डेटा टाइप और Input/Output",
    short: "Variables & Data Types",
    time: "22 मिनट",
    summary: "मेमोरी में जानकारी कैसे सेव करें? किचन के जादुई डब्बों वाले कार्टून से समझिए वेरिएबल, सभी डेटा टाइप, नाम रखने के नियम, इनपुट लेना, टाइप बदलना और Indentation (स्पेस का जादू)।",
    sections: [
      {
        id: "u1-s1",
        h: "1. वेरिएबल (Variable) क्या होता है?",
        cartoon: "jars",
        caption: "कार्टून समझो: जैसे किचन की शेल्फ पर हर डब्बे पर 'चाय पत्ती' या 'चीनी' का स्टिकर लगा होता है, वैसे ही RAM में नाम वाला डब्बा ही 'वेरिएबल' है!",
        p: [
          "Python में <code>=</code> का मतलब गणित वाला 'बराबर' नहीं होता। इसका मतलब होता है: <strong>'डब्बे के अंदर रख दो'</strong>।",
          "Python में पहले से यह बताना नहीं पड़ता कि डब्बे में नंबर जाएगा या नाम — Python अपने आप समझ जाता है। इसे <strong>Dynamic Typing</strong> कहते हैं।"
        ],
        code: [
          {
            t: "variables.py",
            s: `name = "राहुल"      # टेक्स्ट (String)
age = 19            # पूरा नंबर (Integer)
cgpa = 8.5          # दशमलव वाला नंबर (Float)
is_pass = True      # हाँ या ना (Boolean)

print(name, age, cgpa, is_pass)
print(type(name))
print(type(age))`,
            o: `राहुल 19 8.5 True
<class 'str'>
<class 'int'>`
          }
        ]
      },
      {
        id: "u1-s2",
        h: "2. नाम रखने के 4 पक्के नियम & Keywords",
        bullets: [
          "नाम हमेशा <strong>अक्षर (a-z, A-Z)</strong> या <strong>अंडरस्कोर (_)</strong> से शुरू हो। नंबर से कभी नहीं! (<code>1name</code> ❌ गलत, <code>name1</code> ✅ सही)।",
          "बीच में स्पेस नहीं दे सकते — स्पेस की जगह <code>_</code> लगाओ: <code>student_marks</code>।",
          "Python बड़े-छोटे अक्षरों में फ़र्क करता है (<strong>Case-Sensitive</strong>): <code>age</code>, <code>Age</code> और <code>AGE</code> तीन अलग डब्बे हैं।",
          "Python के 35 रिज़र्व शब्द (Keywords जैसे <code>if</code>, <code>for</code>, <code>class</code>, <code>True</code>, <code>def</code>, <code>None</code>) वेरिएबल नाम नहीं बन सकते।"
        ]
      },
      {
        id: "u1-s3",
        h: "3. मुख्य डेटा टाइप (Data Types) की पूरी तालिका",
        table: {
          head: ["प्रकार (Type)", "Python नाम", "असली उदाहरण", "कोड उदाहरण"],
          rows: [
            ["पूर्ण संख्या (Integer)", "<code>int</code>", "रोल नंबर, उम्र, रुपए", "<code>marks = 92</code>"],
            ["दशमलव (Float)", "<code>float</code>", "CGPA, पेट्रोल भाव, वज़न", "<code>price = 96.5</code>"],
            ["जटिल संख्या (Complex)", "<code>complex</code>", "इंजीनियरिंग गणित", "<code>z = 3 + 4j</code>"],
            ["टेक्स्ट (String)", "<code>str</code>", "नाम, शहर, संदेश", "<code>city = \"जयपुर\"</code>"],
            ["तार्किक (Boolean)", "<code>bool</code>", "पास/फेल, ON/OFF", "<code>passed = True</code>"],
            ["खाली (None)", "<code>NoneType</code>", "फॉर्म में खाली जगह", "<code>middle = None</code>"]
          ]
        }
      },
      {
        id: "u1-s4",
        h: "4. यूज़र से Input लेना, Type Casting और f-String",
        warn: {
          t: "90% शुरुआती छात्रों की सबसे बड़ी गलती!",
          d: "<code>input()</code> हमेशा <strong>String (टेक्स्ट)</strong> देता है! अगर आप बिना <code>int()</code> लगाए <code>\"10\" + \"20\"</code> करेंगे तो जवाब <strong>30 नहीं, 1020</strong> आएगा!"
        },
        code: [
          {
            t: "input_fstring.py",
            s: `name = "प्रिया"
age = 18
# Real Python me: age = int(input("उम्र लिखो: "))
next_year = age + 1

# f-string: टेक्स्ट में वेरिएबल जोड़ने का सबसे सुंदर तरीका!
print(f"नमस्ते {name}! अगले साल तुम {next_year} साल की हो जाओगी।")

# print() के दो खास जादू: sep और end
print("15", "08", "2027", sep="-")
print("चाय", end=" + ")
print("समोसा")`,
            o: `नमस्ते प्रिया! अगले साल तुम 19 साल की हो जाओगी।
15-08-2027
चाय + समोसा`
          }
        ],
        tip: {
          t: "Indentation (स्पेस का अनुशासन)",
          d: "C/Java में ब्रैकेट <code>{ }</code> लगते हैं, पर Python में <strong>4 स्पेस (1 Tab)</strong> ही ब्लॉक बनाता है। जहाँ कोलन (<code>:</code>) आए, उसकी अगली लाइन हमेशा 4 स्पेस अंदर लिखें!"
        }
      }
    ]
  },

  {
    id: "u2",
    badge: "अध्याय 2",
    group: "शुरुआत (बिल्कुल ज़ीरो से)",
    title: "ऑपरेटर्स और गणित (Operators & Logic)",
    short: "Operators (पिज़्ज़ा ट्रिक)",
    time: "18 मिनट",
    summary: "Python को सुपर कैलकुलेटर और स्मार्ट दिमाग बनाएँ! पिज़्ज़ा स्लाइस कार्टून से भाग, शेषफल, तुलना, Logical (and/or/not), Identity (is vs ==), और BODMAS प्राथमिकता सीखिए।",
    sections: [
      {
        id: "u2-s1",
        h: "1. गणितीय ऑपरेटर (Arithmetic Operators)",
        cartoon: "pizza",
        caption: "कार्टून समझो: 7 पिज़्ज़ा स्लाइस 2 दोस्तों में बाँटो → / देता है 3.5, // देता है पूरी 3 स्लाइस, और % देता है बची हुई 1 स्लाइस!",
        table: {
          head: ["चिह्न", "नाम", "उदाहरण", "जवाब"],
          rows: [
            ["<code>+  -  *</code>", "जोड़, घटाव, गुणा", "<code>10 + 3</code>, <code>10 * 3</code>", "<code>13</code>, <code>30</code>"],
            ["<code>/</code>", "सामान्य भाग (हमेशा float)", "<code>10 / 2</code>", "<code>5.0</code>"],
            ["<code>//</code>", "पूर्ण भाग (दशमलव हटाओ)", "<code>10 // 3</code>", "<code>3</code>"],
            ["<code>%</code>", "शेषफल (Remainder)", "<code>10 % 3</code>", "<code>1</code>"],
            ["<code>**</code>", "घात (Power)", "<code>2 ** 4</code>", "<code>16</code>"]
          ]
        }
      },
      {
        id: "u2-s2",
        h: "2. तुलना और लॉजिक (Comparison & Logical Operators)",
        story: {
          t: "मूवी देखने का प्लान (and, or, not)",
          d: "<ul><li><strong><code>and</code> (पक्का नियम):</strong> पैसे भी हों <strong>और</strong> मम्मी की अनुमति भी — दोनों सच तभी मूवी!</li><li><strong><code>or</code> (आसान नियम):</strong> बस मिले <strong>या</strong> ऑटो — कोई एक भी सच तो कॉलेज पहुँच गए!</li><li><strong><code>not</code> (उल्टा बटन):</strong> <code>not True</code> का मतलब <code>False</code>।</li></ul>"
        },
        code: [
          {
            t: "operators.py",
            s: `marks = 78
attendance = 82
print("पास?", marks >= 40)
print("एग्जाम अनुमति?", marks >= 40 and attendance >= 75)

# शॉर्टकट असाइनमेंट
score = 10
score += 5
score *= 2
print("फाइनल स्कोर:", score)

# सदस्यता (in / not in)
fruits = ["आम", "केला", "सेब"]
print("आम" in fruits)`,
            o: `पास? True
एग्जाम अनुमति? True
फाइनल स्कोर: 30
True`
          }
        ]
      },
      {
        id: "u2-s3",
        h: "3. `==` बनाम `is` और BODMAS प्राथमिकता (Exam Favorite!)",
        p: [
          "दो अलग ₹500 के नोट हैं → उनकी <strong>कीमत बराबर (<code>==</code> → True)</strong> है, पर वे <strong>एक ही नोट नहीं (<code>is</code> → False)</strong> हैं! इसीलिए वैल्यू की तुलना हमेशा <code>==</code> से करें।",
          "प्राथमिकता क्रम: पहले ब्रैकेट <code>()</code> → फिर घात <code>**</code> (दाएँ से बाएँ!) → फिर <code>* / // %</code> → फिर <code>+ -</code> → फिर तुलना → <code>not</code> → <code>and</code> → <code>or</code>।"
        ],
        exam: {
          t: "कॉलेज एग्जाम उत्तर (English): Difference between == and is",
          b: "<p>The <code>==</code> operator checks <strong>value equality</strong> (whether two objects hold the same data), whereas the <code>is</code> operator checks <strong>object identity</strong> (whether both variables point to the exact same memory address).</p>"
        }
      }
    ]
  },

  {
    id: "u3",
    badge: "अध्याय 3",
    group: "दिमाग लगाना (Logic Building)",
    title: "फ़ैसले और लूप: if-else, for, while & पैटर्न",
    short: "if-else, Loops & Patterns",
    time: "32 मिनट",
    summary: "यहीं से असली प्रोग्रामर बनते हैं! ट्रैफिक लाइट कार्टून से निर्णय लेना और रोबोट फैक्ट्री कार्टून से एक काम 100 बार दोहराना, break/continue/pass और कॉलेज प्रैक्टिकल के स्टार पैटर्न सीखें।",
    sections: [
      {
        id: "u3-s1",
        h: "1. फ़ैसला लेना (`if`, `elif`, `else`)",
        cartoon: "traffic",
        caption: "कार्टून समझो: Python ऊपर से नीचे तक एक-एक शर्त देखता है — पहली सच (True) शर्त मिलते ही वही चलाकर बाकी छोड़ देता है!",
        code: [
          {
            t: "grade_system.py",
            s: `marks = 84

if marks >= 90:
    print("ग्रेड A+ (टॉपर!)")
elif marks >= 75:
    print("ग्रेड A (बढ़िया!)")
elif marks >= 40:
    print("पास हो गए!")
else:
    print("थोड़ी और मेहनत करो!")

# 1-लाइन शॉर्टकट (Ternary)
result = "Pass" if marks >= 40 else "Fail"
print("रिजल्ट:", result)`,
            o: `ग्रेड A (बढ़िया!)
रिजल्ट: Pass`
          }
        ]
      },
      {
        id: "u3-s2",
        h: "2. लूप (`for` और `while`) — आलसी जीनियस का हथियार!",
        cartoon: "rotiFactory",
        caption: "कार्टून समझो: जब पहले से पता हो कितनी बार चलाना है (जैसे 1 से 4) तो `for` लूप; जब शर्त पूरी होने तक चलना हो (जैसे 'चाय उबलने तक') तो `while` लूप!",
        table: {
          head: ["range() रूप", "कौनसे नंबर बनेंगे", "याद रखने की ट्रिक"],
          rows: [
            ["<code>range(5)</code>", "0, 1, 2, 3, 4", "0 से शुरू, 5 शामिल नहीं!"],
            ["<code>range(1, 6)</code>", "1, 2, 3, 4, 5", "शुरू शामिल, अंत गायब!"],
            ["<code>range(2, 11, 2)</code>", "2, 4, 6, 8, 10", "तीसरा नंबर = छलांग (step)!"],
            ["<code>range(5, 0, -1)</code>", "5, 4, 3, 2, 1", "उल्टी गिनती!"]
          ]
        },
        code: [
          {
            t: "prime_and_controls.py",
            s: `# break = तुरंत लूप बंद | continue = यह चक्कर छोड़ो | pass = खाली जगह
for x in range(1, 7):
    if x == 3:
        continue
    if x == 6:
        break
    print(x, end=" ")
print()

# Prime (अभाज्य) संख्या चेक — कॉलेज प्रैक्टिकल फेवरेट!
n = 13
for i in range(2, int(n ** 0.5) + 1):
    if n % i == 0:
        print(n, "Prime नहीं है")
        break
else:
    print(n, "Prime संख्या है!")`,
            o: `1 2 4 5 
13 Prime संख्या है!`
          }
        ],
        warn: {
          t: "Infinite Loop से बचो!",
          d: "<code>while</code> लूप में गिनती बढ़ाना (<code>i += 1</code>) कभी मत भूलो, वरना प्रोग्राम रुकता ही नहीं! कोड टूल्स के पैटर्न जनरेटर से सभी स्टार पैटर्न लाइव बनाकर देख सकते हो।"
        }
      }
    ]
  },

  {
    id: "u4",
    badge: "अध्याय 4",
    group: "दिमाग लगाना (Logic Building)",
    title: "स्ट्रिंग्स (Strings) — टेक्स्ट और मेट्रो ट्रेन स्लाइसिंग",
    short: "Strings & Slicing",
    time: "20 मिनट",
    summary: "नाम, ईमेल, मैसेज सब Strings हैं! मेट्रो ट्रेन के डिब्बों वाले कार्टून से पॉजिटिव/नेगेटिव इंडेक्सिंग, स्लाइसिंग [start:stop:step], Immutability और ज़रूरी स्ट्रिंग मेथड्स सीखें।",
    sections: [
      {
        id: "u4-s1",
        h: "1. इंडेक्सिंग और स्लाइसिंग (मेट्रो ट्रेन नियम!)",
        cartoon: "metro",
        caption: "कार्टून समझो: ट्रेन के पहले डिब्बे का नंबर 0 है। पीछे से गिनें तो आखिरी डिब्बा हमेशा -1 होता है!",
        code: [
          {
            t: "string_slicing.py",
            s: `s = "PYTHON"
print(s[0])      # पहला अक्षर
print(s[-1])     # आखिरी अक्षर
print(s[0:3])    # इंडेक्स 0, 1, 2 (3 शामिल नहीं!)
print(s[::2])    # हर दूसरा अक्षर
print(s[::-1])   # 1 लाइन में उल्टा (Reverse)!

# Palindrome चेक (उल्टा-सीधा एक समान)
word = "Madam"
clean = word.lower()
print("Palindrome?", clean == clean[::-1])`,
            o: `P
N
PYT
PTO
NOHTYP
Palindrome? True`
          }
        ],
        tip: {
          t: "लाइव मेट्रो स्लाइसर इस्तेमाल करो!",
          d: "ऊपर <strong>\"कोड टूल्स\"</strong> में जाकर <strong>\"मेट्रो स्लाइसर\"</strong> टैब खोलो — अपना खुद का नाम लिखो और स्लाइडर हिलाकर देखो!"
        }
      },
      {
        id: "u4-s2",
        h: "2. Strings बदलती नहीं हैं (Immutable) & प्रमुख मेथड्स",
        p: [
          "एक बार स्ट्रिंग बनने के बाद आप <code>s[0] = \"J\"</code> नहीं कर सकते — इससे <code>TypeError</code> आता है। बदलने के लिए नई स्ट्रिंग बनानी पड़ती है (जैसे <code>.replace()</code> से)।"
        ],
        table: {
          head: ["मेथड", "काम", "उदाहरण"],
          rows: [
            ["<code>.upper() / .lower()</code>", "बड़े / छोटे अक्षर", "<code>\"hi\".upper() → \"HI\"</code>"],
            ["<code>.strip()</code>", "आगे-पीछे का खाली स्पेस हटाओ", "<code>\" hi \".strip() → \"hi\"</code>"],
            ["<code>.split(\",\")</code>", "तोड़कर List बनाओ", "<code>\"a,b\".split(\",\") → ['a','b']</code>"],
            ["<code>\"-\".join(list)</code>", "जोड़कर String बनाओ", "<code>\"-\".join(['1','2']) → \"1-2\"</code>"],
            ["<code>.replace(a, b)</code>", "शब्द बदलो", "<code>\"चाय\".replace(\"च\",\"प\")</code>"],
            ["<code>.find() / .count()</code>", "खोजो / गिनती करो", "<code>\"banana\".count(\"a\") → 3</code>"]
          ]
        }
      }
    ]
  },

  {
    id: "u5",
    badge: "अध्याय 5",
    group: "मुख्य Python (एग्जाम की जान)",
    title: "डेटा स्ट्रक्चर: List, Tuple, Set और Dictionary",
    short: "List, Tuple, Set, Dict",
    time: "32 मिनट",
    summary: "100 छात्रों के नंबर एक साथ कैसे सँभालें? चार दोस्तों के बैग वाले कार्टून से समझिए List, Tuple, Set और Dictionary — कब कौनसा चुनें, सभी ज़रूरी ऑपरेशन और List Comprehension!",
    sections: [
      {
        id: "u5-s1",
        h: "1. चारों का फर्क एक नज़र में (10 Marks Exam Table!)",
        cartoon: "fourBags",
        caption: "कार्टून समझो: बदलना है तो List · लॉक रखना है तो Tuple · डुप्लीकेट हटाने हैं तो Set · नाम से सीधा खोजना है तो Dictionary!",
        table: {
          head: ["नाम", "ब्रैकेट", "क्रम (Order)", "बदल सकते हैं?", "डुप्लीकेट"],
          rows: [
            ["List", "<code>[ ]</code>", "हाँ", "हाँ (Mutable)", "चलता है"],
            ["Tuple", "<code>( )</code>", "हाँ", "नहीं (Immutable)", "चलता है"],
            ["Set", "<code>{ }</code>", "नहीं", "हाँ", "नहीं (Unique!)"],
            ["Dictionary", "<code>{k: v}</code>", "हाँ (3.7+)", "हाँ", "Keys unique"]
          ]
        }
      },
      {
        id: "u5-s2",
        h: "2. चारों के लाइव कोड उदाहरण",
        code: [
          {
            t: "data_structures.py",
            s: `# 1. List + List Comprehension
marks = [75, 90, 60]
marks.append(95)
marks.sort(reverse=True)
print("List:", marks)
print("Squares:", [x * x for x in range(1, 6)])

# 2. Tuple (सीलबंद रिकॉर्ड) + स्वैप ट्रिक
point = (28.6, 77.2)
x, y = 10, 20
x, y = y, x
print("Swapped:", x, y, "| Point:", point)

# 3. Set (डुप्लीकेट गायब!)
a = {1, 2, 2, 3}
b = {3, 4}
print("Union:", a | b, "| Common:", a & b)

# 4. Dictionary (फ़ोनबुक!)
student = {"name": "अनन्या", "marks": 92}
print(student.get("name"), "| शहर:", student.get("city", "नहीं दिया"))`,
            o: `List: [95, 90, 75, 60]
Squares: [1, 4, 9, 16, 25]
Swapped: 20 10 | Point: (28.6, 77.2)
Union: {1, 2, 3, 4} | Common: {3}
अनन्या | शहर: नहीं दिया`
          }
        ],
        warn: {
          t: "दो क्लासिक गलतियाँ जो हर छात्र करता है!",
          d: "(1) खाली Set बनाने के लिए <code>{}</code> नहीं, <code>set()</code> लिखो (क्योंकि <code>{}</code> खाली Dictionary बनाता है)। (2) List कॉपी करने के लिए <code>b = a</code> नहीं, <code>b = a.copy()</code> लिखो वरना <code>b</code> बदलने से <code>a</code> भी बदल जाएगा!"
        }
      }
    ]
  }
];
