export type GlossaryCategory = "descriptive" | "probability" | "inference" | "analysis";

export interface GlossaryTerm {
    id: string;
    term: string;
    category: GlossaryCategory;
    definition: string;
    formula?: string; // LaTeX format
}

export const glossaryTerms: GlossaryTerm[] = [
    // Descriptive Statistics
    {
        id: "mean",
        term: "平均値 (Mean)",
        category: "descriptive",
        definition: "データの総和をデータの個数で割った値。データの中心的な位置を表す代表値のひとつ。",
        formula: "$\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i$"
    },
    {
        id: "variance",
        term: "分散 (Variance)",
        category: "descriptive",
        definition: "データのばらつき具合を表す指標。各データと平均値の差（偏差）の2乗の平均。",
        formula: "$s^2 = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2$"
    },
    {
        id: "std-dev",
        term: "標準偏差 (Standard Deviation)",
        category: "descriptive",
        definition: "分散の正の平方根。データのばらつきを元のデータと同じ単位で表したもの。",
        formula: "$s = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}$"
    },
    {
        id: "quartile",
        term: "四分位数 (Quartile)",
        category: "descriptive",
        definition: "データを小さい順に並べたとき、データを4等分する位置にある値。第1四分位数($Q_1$)、第2四分位数(中央値, $Q_2$)、第3四分位数($Q_3$)がある。"
    },
    {
        id: "covariance",
        term: "共分散 (Covariance)",
        category: "descriptive",
        definition: "2つの変数の相関関係の強さを表す指標。正の値なら正の相関、負の値なら負の相関がある。",
        formula: "$s_{xy} = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})(y_i - \\bar{y})$"
    },
    {
        id: "correlation-coeff",
        term: "相関係数 (Correlation Coefficient)",
        category: "descriptive",
        definition: "2つの変数の直線的な関係の強さを-1から1の間で表した指標。共分散をそれぞれの標準偏差の積で割ったもの。",
        formula: "$r = \\frac{s_{xy}}{s_x s_y} = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2} \\sqrt{\\sum (y_i - \\bar{y})^2}}$"
    },

    // Probability
    {
        id: "bayes-theorem",
        term: "ベイズの定理 (Bayes' Theorem)",
        category: "probability",
        definition: "条件付き確率に関する定理。結果から原因の確率を逆推定する際などに用いられる。",
        formula: "$P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$"
    },
    {
        id: "binomial-dist",
        term: "二項分布 (Binomial Distribution)",
        category: "probability",
        definition: "成功確率$p$の試行を$n$回行ったときの成功回数が従う確率分布。",
        formula: "$P(X=k) = {}_n C_k p^k (1-p)^{n-k}$"
    },
    {
        id: "normal-dist",
        term: "正規分布 (Normal Distribution)",
        category: "probability",
        definition: "平均値を中心に左右対称な釣鐘型の分布。自然界や社会現象に多く見られる。",
        formula: "$f(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$"
    },
    {
        id: "poisson-dist",
        term: "ポアソン分布 (Poisson Distribution)",
        category: "probability",
        definition: "稀にしか起こらない現象が、一定期間（または一定空間）に起こる回数が従う分布。",
        formula: "$P(X=k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$"
    },

    // Inference
    {
        id: "confidence-interval-mean",
        term: "母平均の信頼区間 (母分散既知)",
        category: "inference",
        definition: "母分散$\\sigma^2$が分かっている場合に、標本平均$\\bar{X}$から母平均$\\mu$を推定する区間。",
        formula: "$\\bar{X} - 1.96\\frac{\\sigma}{\\sqrt{n}} \\le \\mu \\le \\bar{X} + 1.96\\frac{\\sigma}{\\sqrt{n}} \\quad (95\\%)$"
    },
    {
        id: "test-statistic-z",
        term: "検定統計量 Z",
        category: "inference",
        definition: "母分散既知の場合や大標本の場合の母平均の検定に用いる統計量。",
        formula: "$Z = \\frac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}}$"
    },
    {
        id: "test-statistic-t",
        term: "検定統計量 t",
        category: "inference",
        definition: "母分散未知の場合の母平均の検定に用いる統計量。自由度$n-1$のt分布に従う。",
        formula: "$t = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}}$"
    },
    {
        id: "chi-square-test",
        term: "適合度検定 (カイ二乗検定)",
        category: "inference",
        definition: "観測された度数分布が理論分布と適合しているかを検定する。",
        formula: "$\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$"
    }
];
