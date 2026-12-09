const QUESTIONS = [
  {
    id: 1,
    title: "A+B 问题",
    difficulty: "入门",
    description: "读入两个整数 a 和 b，输出它们的和。",
    input: "一行两个整数 a、b（-10^9 ≤ a, b ≤ 10^9）。",
    output: "一个整数，即 a + b。",
    examples: [
      { input: "3 5", output: "8" },
      { input: "-1 2", output: "1" }
    ],
    hint: "使用 cin 读入、cout 输出；本题结果在 int 范围内。",
    starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    // TODO: 输出 a + b\n    return 0;\n}\n",
    referenceCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}\n"
  },
  {
    id: 2,
    title: "两数之和",
    difficulty: "中等",
    description: "给定一个整数数组和一个目标值 target，找出数组中两个数之和等于 target 的下标（保证有且仅有一组解）。",
    input: "第一行两个整数 n 和 target；第二行 n 个整数。",
    output: "两个下标（从 0 开始），空格分隔。",
    examples: [
      { input: "5 9\n2 7 11 15 3", output: "0 1" }
    ],
    hint: "双重循环枚举 i、j，判断 a[i] + a[j] 是否等于 target。",
    starterCode: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    cin >> n >> target;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    // TODO: 输出和为 target 的一对下标\n    return 0;\n}\n",
    referenceCode: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    cin >> n >> target;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    for (int i = 0; i < n; ++i)\n        for (int j = i + 1; j < n; ++j)\n            if (a[i] + a[j] == target) {\n                cout << i << \" \" << j << endl;\n                return 0;\n            }\n    return 0;\n}\n"
  },
  {
    id: 3,
    title: "斐波那契第 n 项",
    difficulty: "入门",
    description: "斐波那契数列定义为 F(0)=0，F(1)=1，F(n)=F(n-1)+F(n-2)。输入 n，输出第 n 项。",
    input: "一个整数 n（0 ≤ n ≤ 45）。",
    output: "第 n 项的值。",
    examples: [
      { input: "5", output: "5" },
      { input: "0", output: "0" }
    ],
    hint: "用两个变量滚动递推，避免递归重复计算。",
    starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    // TODO: 输出斐波那契第 n 项\n    return 0;\n}\n",
    referenceCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    long long a = 0, b = 1;\n    for (int i = 0; i < n; ++i) {\n        long long c = a + b;\n        a = b;\n        b = c;\n    }\n    cout << a << endl;\n    return 0;\n}\n"
  },
  {
    id: 4,
    title: "回文判断",
    difficulty: "入门",
    description: "输入一个字符串，判断它是否为回文（正读反读相同），是则输出 yes，否则输出 no。",
    input: "一个不含空格的字符串。",
    output: "yes 或 no。",
    examples: [
      { input: "abcba", output: "yes" },
      { input: "abca", output: "no" }
    ],
    hint: "用双指针从两端向中间比较字符。",
    starterCode: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    // TODO: 判断回文并输出 yes / no\n    return 0;\n}\n",
    referenceCode: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    bool ok = true;\n    for (int i = 0, j = (int)s.size() - 1; i < j; ++i, --j)\n        if (s[i] != s[j]) { ok = false; break; }\n    cout << (ok ? \"yes\" : \"no\") << endl;\n    return 0;\n}\n"
  },
  {
    id: 5,
    title: "冒泡排序",
    difficulty: "中等",
    description: "读入 n 个整数，使用冒泡排序按升序输出。",
    input: "第一行整数 n；第二行 n 个整数。",
    output: "升序排列后的 n 个整数，空格分隔。",
    examples: [
      { input: "5\n3 1 4 1 5", output: "1 1 3 4 5" }
    ],
    hint: "每轮相邻比较，把较大的数往后交换。",
    starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    // TODO: 冒泡排序并输出\n    return 0;\n}\n",
    referenceCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    for (int i = 0; i < n - 1; ++i)\n        for (int j = 0; j < n - 1 - i; ++j)\n            if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);\n    for (int i = 0; i < n; ++i)\n        cout << a[i] << (i + 1 < n ? \" \" : \"\\n\");\n    return 0;\n}\n"
  },
  {
    id: 6,
    title: "最大公约数",
    difficulty: "入门",
    description: "输入两个整数，用辗转相除法求它们的最大公约数。",
    input: "两个整数 a、b。",
    output: "最大公约数。",
    examples: [
      { input: "12 18", output: "6" },
      { input: "7 3", output: "1" }
    ],
    hint: "gcd(a, b) = gcd(b, a % b)，直到 b 为 0。",
    starterCode: "#include <iostream>\nusing namespace std;\n\nint gcd(int a, int b) {\n    // TODO: 实现辗转相除\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << gcd(a, b) << endl;\n    return 0;\n}\n",
    referenceCode: "#include <iostream>\nusing namespace std;\n\nint gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << gcd(a, b) << endl;\n    return 0;\n}\n"
  }
];
