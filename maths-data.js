/* Formules de mathématiques, écrites en LaTeX.
   « # clé | titre | sous-titre » ouvre un groupe, puis une formule par ligne :
   identifiant | membre de gauche | réponse | trois mauvaises réponses | précision affichée (facultative)
   L'identifiant sert à retrouver les erreurs enregistrées : ne pas le changer. */
const RAW_FORMULAS = String.raw`
# der | Dérivées | Fonctions usuelles
d-k | \left(k\right)' | 0 | 1 | k | x | k constante
d-affine | \left(ax+b\right)' | a | b | ax | a+b
d-x2 | \left(x^2\right)' | 2x | x | 2x^2 | \frac{x^3}{3}
d-xn | \left(x^n\right)' | n\,x^{n-1} | x^{n-1} | n\,x^{n+1} | \frac{x^{n+1}}{n+1}
d-inv | \left(\frac{1}{x}\right)' | -\frac{1}{x^2} | \frac{1}{x^2} | \ln x | -\frac{1}{x} | x ≠ 0
d-invn | \left(\frac{1}{x^n}\right)' | -\frac{n}{x^{n+1}} | \frac{n}{x^{n+1}} | -\frac{n}{x^{n-1}} | \frac{1}{n\,x^{n-1}} | x ≠ 0
d-sqrt | \left(\sqrt{x}\right)' | \frac{1}{2\sqrt{x}} | \frac{1}{\sqrt{x}} | 2\sqrt{x} | -\frac{1}{2\sqrt{x}} | x > 0
d-exp | \left(e^x\right)' | e^x | x\,e^{x-1} | \frac{e^x}{x} | \ln x
d-ln | \left(\ln x\right)' | \frac{1}{x} | -\frac{1}{x^2} | e^x | \frac{1}{\ln x} | x > 0
d-ax | \left(a^x\right)' | a^x\ln a | x\,a^{x-1} | a^x | \frac{a^x}{\ln a} | a > 0
d-log | \left(\log_a x\right)' | \frac{1}{x\ln a} | \frac{\ln a}{x} | \frac{1}{x} | \frac{1}{ax} | x > 0, a > 0 et a ≠ 1
d-sin | \left(\sin x\right)' | \cos x | -\cos x | -\sin x | \tan x
d-cos | \left(\cos x\right)' | -\sin x | \sin x | -\cos x | \tan x
d-tan | \left(\tan x\right)' | 1+\tan^2 x=\frac{1}{\cos^2 x} | 1-\tan^2 x | \frac{1}{\sin^2 x} | -\frac{1}{\cos^2 x}
d-asin | \left(\arcsin x\right)' | \frac{1}{\sqrt{1-x^2}} | -\frac{1}{\sqrt{1-x^2}} | \frac{1}{\sqrt{1+x^2}} | \frac{1}{1+x^2} | −1 < x < 1
d-acos | \left(\arccos x\right)' | -\frac{1}{\sqrt{1-x^2}} | \frac{1}{\sqrt{1-x^2}} | -\frac{1}{1+x^2} | -\frac{1}{\sqrt{1+x^2}} | −1 < x < 1
d-atan | \left(\arctan x\right)' | \frac{1}{1+x^2} | \frac{1}{1-x^2} | -\frac{1}{1+x^2} | \frac{1}{\sqrt{1-x^2}}

# der | Dérivées | Opérations et fonctions composées
d-sum | \left(u+v\right)' | u'+v' | u'v' | u'v+uv' | u'-v'
d-ku | \left(k\,u\right)' | k\,u' | u' | k'\,u' | k+u' | k constante
d-prod | \left(uv\right)' | u'v+uv' | u'v' | u'v-uv' | uv+u'v'
d-invv | \left(\frac{1}{v}\right)' | -\frac{v'}{v^2} | \frac{v'}{v^2} | \frac{1}{v'} | -\frac{1}{v^2} | v ≠ 0
d-quot | \left(\frac{u}{v}\right)' | \frac{u'v-uv'}{v^2} | \frac{u'v+uv'}{v^2} | \frac{uv'-u'v}{v^2} | \frac{u'}{v'} | v ≠ 0
d-comp | \left(g(u)\right)' | u'\,g'(u) | g'(u) | g'(u') | u\,g'(u) | dérivée d’une fonction composée
d-un | \left(u^n\right)' | n\,u'\,u^{n-1} | n\,u^{n-1} | n\,u'\,u^{n+1} | u'\,u^{n-1}
d-squ | \left(\sqrt{u}\right)' | \frac{u'}{2\sqrt{u}} | \frac{1}{2\sqrt{u}} | \frac{u'}{\sqrt{u}} | \frac{\sqrt{u'}}{2} | u > 0
d-eu | \left(e^u\right)' | u'\,e^u | e^u | e^{u'} | u\,e^{u-1}
d-lnu | \left(\ln u\right)' | \frac{u'}{u} | \frac{1}{u} | \frac{u}{u'} | \ln u' | u > 0
d-sinu | \left(\sin u\right)' | u'\cos u | \cos u | -u'\cos u | \cos u'
d-cosu | \left(\cos u\right)' | -u'\sin u | u'\sin u | -\sin u | -\sin u'

# int | Intégrales | Primitives usuelles
i-k | \int k\,dx | kx+C | k+C | \frac{k^2}{2}+C | \frac{kx^2}{2}+C | k constante
i-xn | \int x^n\,dx | \frac{x^{n+1}}{n+1}+C | n\,x^{n-1}+C | \frac{x^{n+1}}{n}+C | \frac{x^{n-1}}{n-1}+C | n ≠ −1
i-inv | \int \frac{1}{x}\,dx | \ln\lvert x\rvert+C | -\frac{1}{x^2}+C | \frac{1}{\ln\lvert x\rvert}+C | -\ln\lvert x\rvert+C | x ≠ 0
i-inv2 | \int \frac{1}{x^2}\,dx | -\frac{1}{x}+C | \frac{1}{x}+C | -\frac{2}{x^3}+C | \ln\left(x^2\right)+C | x ≠ 0
i-sqinv | \int \frac{1}{\sqrt{x}}\,dx | 2\sqrt{x}+C | \sqrt{x}+C | \frac{1}{2\sqrt{x}}+C | \ln\sqrt{x}+C | x > 0
i-sqrt | \int \sqrt{x}\,dx | \frac{2}{3}x\sqrt{x}+C | \frac{1}{2\sqrt{x}}+C | \frac{3}{2}x\sqrt{x}+C | 2\sqrt{x}+C | x > 0
i-exp | \int e^x\,dx | e^x+C | \frac{e^{x+1}}{x+1}+C | x\,e^x+C | -e^x+C
i-eax | \int e^{ax}\,dx | \frac{1}{a}e^{ax}+C | a\,e^{ax}+C | e^{ax}+C | \frac{1}{x}e^{ax}+C | a ≠ 0
i-ax | \int a^x\,dx | \frac{a^x}{\ln a}+C | a^x\ln a+C | \frac{a^{x+1}}{x+1}+C | a^x+C | a > 0 et a ≠ 1
i-ln | \int \ln x\,dx | x\ln x-x+C | \frac{1}{x}+C | x\ln x+C | x\ln x+x+C | x > 0
i-sin | \int \sin x\,dx | -\cos x+C | \cos x+C | -\sin x+C | \tan x+C
i-cos | \int \cos x\,dx | \sin x+C | -\sin x+C | \cos x+C | -\cos x+C
i-tan | \int \tan x\,dx | -\ln\lvert\cos x\rvert+C | \ln\lvert\cos x\rvert+C | \frac{1}{\cos^2 x}+C | \ln\lvert\sin x\rvert+C
i-sec2 | \int \frac{1}{\cos^2 x}\,dx | \tan x+C | -\tan x+C | \frac{1}{\sin x}+C | \ln\left(\cos^2 x\right)+C
i-atan | \int \frac{1}{1+x^2}\,dx | \arctan x+C | \arcsin x+C | \ln\left(1+x^2\right)+C | -\arctan x+C
i-atana | \int \frac{1}{x^2+a^2}\,dx | \frac{1}{a}\arctan\frac{x}{a}+C | \arctan\frac{x}{a}+C | a\arctan\frac{x}{a}+C | \frac{1}{a}\arctan x+C | a ≠ 0
i-asin | \int \frac{1}{\sqrt{1-x^2}}\,dx | \arcsin x+C | \arctan x+C | \sqrt{1-x^2}+C | 2\sqrt{1-x^2}+C | −1 < x < 1
i-sin2 | \int \sin^2 x\,dx | \frac{x}{2}-\frac{\sin 2x}{4}+C | \frac{x}{2}+\frac{\sin 2x}{4}+C | \frac{\sin^3 x}{3}+C | -\cos^2 x+C
i-cos2 | \int \cos^2 x\,dx | \frac{x}{2}+\frac{\sin 2x}{4}+C | \frac{x}{2}-\frac{\sin 2x}{4}+C | \frac{\cos^3 x}{3}+C | \sin^2 x+C

# int | Intégrales | Primitives de fonctions composées
i-un | \int u'\,u^n\,dx | \frac{u^{n+1}}{n+1}+C | n\,u^{n-1}+C | \frac{u^{n+1}}{n}+C | \frac{u'\,u^{n+1}}{n+1}+C | n ≠ −1
i-uinv | \int \frac{u'}{u}\,dx | \ln\lvert u\rvert+C | \frac{1}{u}+C | \ln\lvert u'\rvert+C | -\frac{1}{u^2}+C | u ≠ 0
i-uinv2 | \int \frac{u'}{u^2}\,dx | -\frac{1}{u}+C | \frac{1}{u}+C | \ln\left(u^2\right)+C | -\frac{2}{u^3}+C | u ≠ 0
i-squ | \int \frac{u'}{\sqrt{u}}\,dx | 2\sqrt{u}+C | \sqrt{u}+C | \frac{1}{2\sqrt{u}}+C | \ln\sqrt{u}+C | u > 0
i-eu | \int u'\,e^u\,dx | e^u+C | u'\,e^u+C | u\,e^u+C | \frac{e^{u+1}}{u+1}+C
i-cosu | \int u'\cos u\,dx | \sin u+C | -\sin u+C | u'\sin u+C | \cos u+C
i-sinu | \int u'\sin u\,dx | -\cos u+C | \cos u+C | -u'\cos u+C | \sin u+C
i-atanu | \int \frac{u'}{1+u^2}\,dx | \arctan u+C | \ln\left(1+u^2\right)+C | \arcsin u+C | \frac{1}{1+u}+C

# int | Intégrales | Propriétés de l’intégrale
i-ftc | \int_a^b f(x)\,dx | F(b)-F(a) | F(a)-F(b) | f(b)-f(a) | F(b)+F(a) | F est une primitive de f
i-parts | \int_a^b u\,v'\,dx | \left[uv\right]_a^b-\int_a^b u'v\,dx | \left[uv\right]_a^b+\int_a^b u'v\,dx | \left[u'v\right]_a^b-\int_a^b uv\,dx | \left[uv\right]_a^b-\int_a^b u'v'\,dx | intégration par parties
i-subst | \int_a^b f(u(x))\,u'(x)\,dx | \int_{u(a)}^{u(b)} f(t)\,dt | \int_a^b f(t)\,dt | \int_{u'(a)}^{u'(b)} f(t)\,dt | \int_{f(a)}^{f(b)} u(t)\,dt | changement de variable t = u(x)
i-lin | \int_a^b \left(\alpha f+\beta g\right) | \alpha\int_a^b f+\beta\int_a^b g | \alpha\beta\int_a^b fg | (\alpha+\beta)\int_a^b (f+g) | \alpha\int_a^b f\times\beta\int_a^b g | linéarité, α et β constantes
i-chasles | \int_a^c f(x)\,dx+\int_c^b f(x)\,dx | \int_a^b f(x)\,dx | \int_b^a f(x)\,dx | 2\int_a^b f(x)\,dx | \int_c^b 2f(x)\,dx | relation de Chasles
i-swap | \int_b^a f(x)\,dx | -\int_a^b f(x)\,dx | \int_a^b f(x)\,dx | \int_{-a}^{-b} f(x)\,dx | \frac{1}{\int_a^b f(x)\,dx}
i-mean | \text{Valeur moyenne de }f | \frac{1}{b-a}\int_a^b f(x)\,dx | \int_a^b f(x)\,dx | \frac{f(a)+f(b)}{2} | (b-a)\int_a^b f(x)\,dx | sur l’intervalle [a ; b]

# trig | Trigonométrie | Dans un triangle
t-soh | \sin\theta | \frac{\text{opposé}}{\text{hypoténuse}} | \frac{\text{adjacent}}{\text{hypoténuse}} | \frac{\text{opposé}}{\text{adjacent}} | \frac{\text{hypoténuse}}{\text{opposé}} | triangle rectangle
t-cah | \cos\theta | \frac{\text{adjacent}}{\text{hypoténuse}} | \frac{\text{opposé}}{\text{hypoténuse}} | \frac{\text{adjacent}}{\text{opposé}} | \frac{\text{hypoténuse}}{\text{adjacent}} | triangle rectangle
t-toa | \tan\theta | \frac{\text{opposé}}{\text{adjacent}} | \frac{\text{adjacent}}{\text{opposé}} | \frac{\text{opposé}}{\text{hypoténuse}} | \frac{\text{hypoténuse}}{\text{adjacent}} | triangle rectangle
t-kashi | a^2 | b^2+c^2-2bc\cos\widehat{A} | b^2+c^2+2bc\cos\widehat{A} | b^2+c^2-2bc\sin\widehat{A} | b^2+c^2-bc\cos\widehat{A} | loi des cosinus (Al-Kashi), côté a opposé à l’angle A
t-sines | \frac{a}{\sin\widehat{A}} | \frac{b}{\sin\widehat{B}}=\frac{c}{\sin\widehat{C}} | \frac{b}{\cos\widehat{B}}=\frac{c}{\cos\widehat{C}} | \frac{\sin\widehat{B}}{b}=\frac{\sin\widehat{C}}{c} | b\sin\widehat{B}=c\sin\widehat{C} | loi des sinus, côté a opposé à l’angle A

# trig | Trigonométrie | Relations de base
t-pyth | \cos^2 x+\sin^2 x | 1 | 0 | 2 | \tan^2 x
t-tan | \tan x | \frac{\sin x}{\cos x} | \frac{\cos x}{\sin x} | \sin x\cos x | \frac{1}{\cos x}
t-1tan2 | 1+\tan^2 x | \frac{1}{\cos^2 x} | \frac{1}{\sin^2 x} | \cos^2 x | \frac{1}{\cos x}

# trig | Trigonométrie | Valeurs remarquables
t-s0 | \sin 0 | 0 | 1 | \frac{1}{2} | -1 | 0°
t-s30 | \sin\frac{\pi}{6} | \frac{1}{2} | \frac{\sqrt{3}}{2} | \frac{\sqrt{2}}{2} | \frac{\sqrt{3}}{3} | 30°
t-s45 | \sin\frac{\pi}{4} | \frac{\sqrt{2}}{2} | \frac{1}{2} | \frac{\sqrt{3}}{2} | 1 | 45°
t-s60 | \sin\frac{\pi}{3} | \frac{\sqrt{3}}{2} | \frac{1}{2} | \frac{\sqrt{2}}{2} | \sqrt{3} | 60°
t-s90 | \sin\frac{\pi}{2} | 1 | 0 | -1 | \frac{\sqrt{2}}{2} | 90°
t-c0 | \cos 0 | 1 | 0 | \frac{1}{2} | -1 | 0°
t-c30 | \cos\frac{\pi}{6} | \frac{\sqrt{3}}{2} | \frac{1}{2} | \frac{\sqrt{2}}{2} | \sqrt{3} | 30°
t-c45 | \cos\frac{\pi}{4} | \frac{\sqrt{2}}{2} | \frac{1}{2} | \frac{\sqrt{3}}{2} | 1 | 45°
t-c60 | \cos\frac{\pi}{3} | \frac{1}{2} | \frac{\sqrt{3}}{2} | \frac{\sqrt{2}}{2} | \frac{\sqrt{3}}{3} | 60°
t-c90 | \cos\frac{\pi}{2} | 0 | 1 | -1 | \frac{1}{2} | 90°
t-t30 | \tan\frac{\pi}{6} | \frac{\sqrt{3}}{3} | \sqrt{3} | 1 | \frac{1}{2} | 30°
t-t45 | \tan\frac{\pi}{4} | 1 | \frac{\sqrt{2}}{2} | \sqrt{3} | \frac{\sqrt{3}}{3} | 45°
t-t60 | \tan\frac{\pi}{3} | \sqrt{3} | \frac{\sqrt{3}}{3} | 1 | \frac{\sqrt{3}}{2} | 60°

# trig | Trigonométrie | Angles associés
t-sneg | \sin(-x) | -\sin x | \sin x | \cos x | -\cos x
t-cneg | \cos(-x) | \cos x | -\cos x | \sin x | -\sin x
t-tneg | \tan(-x) | -\tan x | \tan x | \frac{1}{\tan x} | -\frac{1}{\tan x}
t-spim | \sin(\pi-x) | \sin x | -\sin x | \cos x | -\cos x
t-cpim | \cos(\pi-x) | -\cos x | \cos x | \sin x | -\sin x
t-spip | \sin(\pi+x) | -\sin x | \sin x | \cos x | -\cos x
t-cpip | \cos(\pi+x) | -\cos x | \cos x | \sin x | -\sin x
t-shm | \sin\left(\frac{\pi}{2}-x\right) | \cos x | -\cos x | \sin x | -\sin x
t-chm | \cos\left(\frac{\pi}{2}-x\right) | \sin x | -\sin x | \cos x | -\cos x
t-shp | \sin\left(\frac{\pi}{2}+x\right) | \cos x | -\cos x | \sin x | -\sin x
t-chp | \cos\left(\frac{\pi}{2}+x\right) | -\sin x | \sin x | \cos x | -\cos x

# trig | Trigonométrie | Addition et duplication
t-sadd | \sin(a+b) | \sin a\cos b+\cos a\sin b | \sin a\cos b-\cos a\sin b | \cos a\cos b+\sin a\sin b | \sin a+\sin b
t-ssub | \sin(a-b) | \sin a\cos b-\cos a\sin b | \sin a\cos b+\cos a\sin b | \cos a\cos b-\sin a\sin b | \sin a-\sin b
t-cadd | \cos(a+b) | \cos a\cos b-\sin a\sin b | \cos a\cos b+\sin a\sin b | \sin a\cos b-\cos a\sin b | \cos a+\cos b
t-csub | \cos(a-b) | \cos a\cos b+\sin a\sin b | \cos a\cos b-\sin a\sin b | \sin a\cos b+\cos a\sin b | \cos a-\cos b
t-tadd | \tan(a+b) | \frac{\tan a+\tan b}{1-\tan a\tan b} | \frac{\tan a+\tan b}{1+\tan a\tan b} | \frac{\tan a-\tan b}{1+\tan a\tan b} | \tan a+\tan b
t-tsub | \tan(a-b) | \frac{\tan a-\tan b}{1+\tan a\tan b} | \frac{\tan a-\tan b}{1-\tan a\tan b} | \frac{\tan a+\tan b}{1-\tan a\tan b} | \tan a-\tan b
t-s2 | \sin 2a | 2\sin a\cos a | \sin a\cos a | 2\sin a | \cos^2 a-\sin^2 a
t-c2 | \cos 2a | \cos^2 a-\sin^2 a | \cos^2 a+\sin^2 a | 2\sin a\cos a | 1-2\cos^2 a | aussi égal à 2 cos² a − 1 et à 1 − 2 sin² a
t-t2 | \tan 2a | \frac{2\tan a}{1-\tan^2 a} | \frac{2\tan a}{1+\tan^2 a} | 2\tan a | \frac{\tan a}{1-\tan^2 a}
t-cc | \cos^2 a | \frac{1+\cos 2a}{2} | \frac{1-\cos 2a}{2} | \frac{1+\sin 2a}{2} | 1+\cos 2a
t-ss | \sin^2 a | \frac{1-\cos 2a}{2} | \frac{1+\cos 2a}{2} | \frac{1-\sin 2a}{2} | 1-\cos 2a

# trig | Trigonométrie | Produits et sommes
t-pcc | \cos a\cos b | \frac{\cos(a-b)+\cos(a+b)}{2} | \frac{\cos(a-b)-\cos(a+b)}{2} | \frac{\sin(a+b)+\sin(a-b)}{2} | \cos(a-b)+\cos(a+b)
t-pss | \sin a\sin b | \frac{\cos(a-b)-\cos(a+b)}{2} | \frac{\cos(a-b)+\cos(a+b)}{2} | \frac{\cos(a+b)-\cos(a-b)}{2} | \frac{\sin(a+b)+\sin(a-b)}{2}
t-psc | \sin a\cos b | \frac{\sin(a+b)+\sin(a-b)}{2} | \frac{\sin(a+b)-\sin(a-b)}{2} | \frac{\cos(a-b)+\cos(a+b)}{2} | \sin(a+b)+\sin(a-b)
t-aspl | \sin p+\sin q | 2\sin\frac{p+q}{2}\cos\frac{p-q}{2} | 2\cos\frac{p+q}{2}\sin\frac{p-q}{2} | 2\cos\frac{p+q}{2}\cos\frac{p-q}{2} | \sin(p+q)
t-asmi | \sin p-\sin q | 2\cos\frac{p+q}{2}\sin\frac{p-q}{2} | 2\sin\frac{p+q}{2}\cos\frac{p-q}{2} | -2\sin\frac{p+q}{2}\sin\frac{p-q}{2} | \sin(p-q)
t-acpl | \cos p+\cos q | 2\cos\frac{p+q}{2}\cos\frac{p-q}{2} | 2\sin\frac{p+q}{2}\cos\frac{p-q}{2} | -2\sin\frac{p+q}{2}\sin\frac{p-q}{2} | \cos(p+q)
t-acmi | \cos p-\cos q | -2\sin\frac{p+q}{2}\sin\frac{p-q}{2} | 2\sin\frac{p+q}{2}\sin\frac{p-q}{2} | 2\cos\frac{p+q}{2}\cos\frac{p-q}{2} | \cos(p-q)
`;

const FORMULA_THEMES = {};
const FORMULAS = [];
for (const line of RAW_FORMULAS.trim().split('\n').filter(Boolean)) {
  if (line[0] === '#') {
    const [theme, title, group] = line.slice(1).split('|').map(s => s.trim());
    FORMULA_THEMES[theme] = title;
    FORMULAS.group = { theme, group };
  } else {
    const [id, left, right, w1, w2, w3, note = ''] = line.split('|').map(s => s.trim());
    FORMULAS.push({ id, ...FORMULAS.group, left, right, wrong: [w1, w2, w3], note });
  }
}
delete FORMULAS.group;
