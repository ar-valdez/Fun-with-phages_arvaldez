// beamerdef.js
// Converted from beamerdef.tex for use with MathJax 3 in HTML/reveal.js

window.BeamerDefMathJax = {
  loader: {
    load: ['[tex]/color']
  },

  tex: {
    packages: { '[+]': ['color'] },

    macros: {
      //%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
      // Personal math issues
      //%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

      vc:    ['\\mathbf{#1}', 1],
      epi:   ['\\left( #1;#2 \\right)', 2],
      grad:  ['\\operatorname{\\nabla}{\\! #1}', 1],
      divg:  ['\\operatorname{div}{(#1)}', 1],

      intOm:    ['\\int_\\Omega{#1\\,}\\,d\\Omega', 1],
      intOmF:   ['\\int_{\\Omega_F}{#1\\,}\\,d\\Omega_F', 1],
      intOmA:   ['\\int_{\\Omega_A}{#1\\,}\\,d\\Omega_A', 1],
      intGamma: ['\\int_\\Gamma{#1\\,}\\,d\\Gamma', 1],
      intOmH:   ['\\int_{\\Omega^h}{#1\\,}\\,d\\Omega^h', 1],
      intD:     ['\\int_\\Delta{#1\\,}\\,d\\F', 1],

      bmat: '\\begin{bmatrix}',
      emat: '\\end{bmatrix}',

      der:   ['\\dfrac{d #1}{d #2}', 2],
      derp:  ['\\dfrac{\\partial #1}{\\partial #2}', 2],
      derpp: ['\\dfrac{\\partial^2 #1}{\\partial #2^2}', 2],
      divx:  ['\\dfrac{\\partial}{\\partial x}\\left( #1 \\right)', 1],

      Ten:   ['\\mathbb{#1}', 1],
      Reals: '\\mathbb{R}',

      dt:  ['\\dot{#1}', 1],
      ddt: ['\\ddot{#1}', 1],

      etal: '~\\textit{et al.}~',
      Span: '\\textrm{Span}',
      Null: '\\textrm{Null}',

      abs:   ['\\lvert#1\\rvert', 1],
      lrabs: ['\\left\\lvert#1\\right\\rvert', 1],
      norm:  ['\\lVert#1\\rVert', 1],
      lrnorm:['\\left\\lVert#1\\right\\rVert', 1],

      //%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
      // Personal Caps style
      //%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

      A: '\\mathcal{A}',
      B: '\\mathcal{B}',
      C: '\\mathcal{C}',
      E: '\\mathcal{E}',
      F: '\\mathcal{F}',
      G: '\\mathcal{G}',
      H: '\\mathcal{H}',
      I: '\\mathcal{I}',
      J: '\\mathcal{J}',
      K: '\\mathcal{K}',
      L: '\\mathcal{L}',
      M: '\\mathcal{M}',
      N: '\\mathcal{N}',
      O: '\\mathcal{O}',
      P: '\\mathcal{P}',
      Q: '\\mathcal{Q}',
      S: '\\mathcal{S}',
      R: '\\mathcal{R}',
      D: '\\mathcal{D}',
      T: '\\mathcal{T}',
      U: '\\mathcal{U}',
      V: '\\mathcal{V}',
      W: '\\mathcal{W}',
      X: '\\mathcal{X}',
      Y: '\\mathcal{Y}',
      Z: '\\mathcal{Z}',

      // In MathJax, this is a cleaner replacement for:
      // \newcommand{\mat}[1]{\mbox{\boldmath{$#1$}}}
      mat: ['\\boldsymbol{#1}', 1],

      red:   ['\\textcolor{red}{#1}', 1],
      blue:  ['\\textcolor{blue}{#1}', 1],

      // Original LaTeX used mygreen = RGB{28,172,0}
      green: ['\\textcolor{#1CAC00}{#1}', 1]
    }
  }
};

