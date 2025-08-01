# Chapitre : Notions de Logique - 1ère Bac SM (Maroc)

## Table des matières
1. [Propositions logiques](#1-propositions-logiques)
2. [Connecteurs logiques](#2-connecteurs-logiques)
3. [Quantificateurs](#3-quantificateurs)
4. [Raisonnements mathématiques](#4-raisonnements-mathématiques)
5. [Exercices d'application](#5-exercices-dapplication)

---

## 1. Propositions logiques

### Définition
Une **proposition logique** est un énoncé mathématique qui a une valeur de vérité unique : soit **vrai (V)**, soit **faux (F)**.

### Exemples
- "2 + 2 = 4" → Vrai
- "3 < 0" → Faux
- "x > 0" → *N'est pas une proposition* (dépend de *x*)

### Remarque
Une proposition ne peut être simultanément vraie et fausse.

---

## 2. Connecteurs logiques

### a) Négation (non)
Soit \(P\) une proposition. La **négation** de \(P\), notée \(\neg P\) (ou "non P"), est définie par :
- \(\neg P\) est vraie si \(P\) est fausse
- \(\neg P\) est fausse si \(P\) est vraie

**Table de vérité :**
| \(P\) | \(\neg P\) |
|-------|------------|
| V     | F          |
| F     | V          |

**Exemple :**  
\(P\) : "x = 0" → \(\neg P\) : "x ≠ 0"

---

### b) Conjonction (et)
Soient \(P\) et \(Q\) deux propositions. La **conjonction** \(P \land Q\) ("P et Q") est vraie seulement si \(P\) et \(Q\) sont vraies.

**Table de vérité :**
| \(P\) | \(Q\) | \(P \land Q\) |
|-------|-------|---------------|
| V     | V     | V             |
| V     | F     | F             |
| F     | V     | F             |
| F     | F     | F             |

**Exemple :**  
\(P\) : "x > 0", \(Q\) : "x < 10" → \(P \land Q\) : "0 < x < 10"

---

### c) Disjonction (ou)
Soient \(P\) et \(Q\) deux propositions. La **disjonction** \(P \lor Q\) ("P ou Q") est vraie si au moins l'une des propositions est vraie.

**Table de vérité :**
| \(P\) | \(Q\) | \(P \lor Q\) |
|-------|-------|---------------|
| V     | V     | V             |
| V     | F     | V             |
| F     | V     | V             |
| F     | F     | F             |

**Remarque :** Le "ou" logique est **inclusif** (les deux peuvent être vrais).

**Exemple :**  
\(P\) : "x est pair", \(Q\) : "x est multiple de 3" → \(P \lor Q\) : "x est pair ou multiple de 3"

---

### d) Implication (⇒)
Soient \(P\) et \(Q\) deux propositions. L'**implication** \(P \Rightarrow Q\) ("P implique Q") est fausse seulement si \(P\) est vraie et \(Q\) est fausse.

**Table de vérité :**
| \(P\) | \(Q\) | \(P \Rightarrow Q\) |
|-------|-------|---------------------|
| V     | V     | V                   |
| V     | F     | F                   |
| F     | V     | V                   |
| F     | F     | V                   |

**Remarques :**
- \(P \Rightarrow Q\) équivaut à \(\neg P \lor Q\)
- En mathématiques, \(P \Rightarrow Q\) signifie "Si \(P\) est vraie, alors \(Q\) est vraie"

**Exemple :**  
\(P\) : "x est multiple de 4", \(Q\) : "x est multiple de 2" → \(P \Rightarrow Q\) est vraie.

---

### e) Équivalence (⇔)
Soient \(P\) et \(Q\) deux propositions. L'**équivalence** \(P \Leftrightarrow Q\) ("P équivaut à Q") est vraie si \(P\) et \(Q\) ont la même valeur de vérité.

**Table de vérité :**
| \(P\) | \(Q\) | \(P \Leftrightarrow Q\) |
|-------|-------|-------------------------|
| V     | V     | V                       |
| V     | F     | F                       |
| F     | V     | F                       |
| F     | F     | V                       |

**Remarques :**
- \(P \Leftrightarrow Q\) équivaut à \((P \Rightarrow Q) \land (Q \Rightarrow P)\)
- \(P \Leftrightarrow Q\) signifie "\(P\) si et seulement si \(Q\)"

**Exemple :**  
\(P\) : "x est pair", \(Q\) : "x est divisible par 2" → \(P \Leftrightarrow Q\) est vraie.

---

### Démonstration : Équivalence entre \(P \Rightarrow Q\) et \(\neg Q \Rightarrow \neg P\) (Contraposée)

**Propriété :**  
\(P \Rightarrow Q\) est équivalente à \(\neg Q \Rightarrow \neg P\).

**Démonstration par table de vérité :**

| \(P\) | \(Q\) | \(\neg P\) | \(\neg Q\) | \(P \Rightarrow Q\) | \(\neg Q \Rightarrow \neg P\) |
|-------|-------|------------|------------|---------------------|-------------------------------|
| V     | V     | F          | F          | V                   | V                             |
| V     | F     | F          | V          | F                   | F                             |
| F     | V     | V          | F          | V                   | V                             |
| F     | F     | V          | V          | V                   | V                             |

Les colonnes \(P \Rightarrow Q\) et \(\neg Q \Rightarrow \neg P\) sont identiques.  
**Conclusion :** \(P \Rightarrow Q \equiv \neg Q \Rightarrow \neg P\).

---

## 3. Quantificateurs

### a) Quantificateur universel (\(\forall\))
- **Notation :** \(\forall x \in E, P(x)\)
- **Signification :** "Pour tout élément \(x\) de l'ensemble \(E\), la propriété \(P(x)\) est vraie"
- **Exemple :** \(\forall x \in \mathbb{R}, x^2 \geq 0\)

---

### b) Quantificateur existentiel (\(\exists\))
- **Notation :** \(\exists x \in E, P(x)\)
- **Signification :** "Il existe au moins un élément \(x\) de \(E\) tel que \(P(x)\) est vraie"
- **Exemple :** \(\exists x \in \mathbb{R}, x^2 = 2\)

---

### c) Négation des quantificateurs
**Propriétés :**
1. \(\neg (\forall x \in E, P(x)) \equiv \exists x \in E, \neg P(x)\)
2. \(\neg (\exists x \in E, P(x)) \equiv \forall x \in E, \neg P(x)\)

**Exemples :**
- Négation de "\(\forall x \in \mathbb{R}, x > 0\)" : "\(\exists x \in \mathbb{R}, x \leq 0\)"
- Négation de "\(\exists x \in \mathbb{Z}, x^2 = 2\)" : "\(\forall x \in \mathbb{Z}, x^2 \neq 2\)"

---

## 4. Raisonnements mathématiques

### a) Raisonnement par contraposée
**Principe :** Pour montrer \(P \Rightarrow Q\), on montre \(\neg Q \Rightarrow \neg P\).

**Exemple :**  
**Proposition :** Si \(n^2\) est pair, alors \(n\) est pair.  
**Preuve par contraposée :**  
- Contraposée : Si \(n\) est impair, alors \(n^2\) est impair.
- Supposons \(n\) impair : \(n = 2k + 1\) (\(k \in \mathbb{Z}\)).
- Alors \(n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1\), qui est impair.
- **Conclusion :** La contraposée est vraie, donc l'implication initiale est vraie.

---

### b) Raisonnement par l'absurde
**Principe :** Pour montrer qu'une proposition \(P\) est vraie :
1. On suppose que \(P\) est fausse (\(\neg P\) est vraie).
2. On montre que cette hypothèse mène à une contradiction.
3. On conclut que \(P\) est vraie.

**Exemple :**  
**Proposition :** \(\sqrt{2}\) est irrationnel.  
**Preuve par l'absurde :**  
- Supposons que \(\sqrt{2}\) est rationnel : \(\sqrt{2} = \frac{p}{q}\) avec \(p, q\) entiers premiers entre eux.
- Alors \(2 = \frac{p^2}{q^2} \Rightarrow p^2 = 2q^2\).
- Donc \(p^2\) est pair \(\Rightarrow\) \(p\) est pair (d'après l'exemple précédent).
- \(p = 2k\) (\(k \in \mathbb{Z}\)) \(\Rightarrow (2k)^2 = 2q^2 \Rightarrow 4k^2 = 2q^2 \Rightarrow q^2 = 2k^2\).
- Donc \(q^2\) est pair \(\Rightarrow\) \(q\) est pair.
- **Contradiction :** \(p\) et \(q\) sont tous les deux pairs, donc pas premiers entre eux.
- **Conclusion :** \(\sqrt{2}\) est irrationnel.

---

### c) Raisonnement par récurrence
**Principe :** Pour montrer qu'une propriété \(P(n)\) est vraie pour tout \(n \geq n_0\) :
1. **Initialisation :** Vérifier \(P(n_0)\).
2. **Hérédité :** Montrer que si \(P(k)\) est vraie (pour \(k \geq n_0\)), alors \(P(k+1)\) est vraie.
3. **Conclusion :** \(P(n)\) est vraie pour tout \(n \geq n_0\).

**Exemple :**  
**Proposition :** \(\forall n \in \mathbb{N}, \sum_{k=1}^n k = \frac{n(n+1)}{2}\).  
**Preuve par récurrence :**  
- **Initialisation (\(n=0\)) :** \(\sum_{k=1}^0 k = 0\) et \(\frac{0 \times 1}{2} = 0\) → Vrai.
- **Hérédité :**  
  - Hypothèse de récurrence : \(\sum_{k=1}^m k = \frac{m(m+1)}{2}\) pour un \(m \geq 0\).
  - Montrons pour \(m+1\) :  
    \[
    \sum_{k=1}^{m+1} k = \left( \sum_{k=1}^m k \right) + (m+1) = \frac{m(m+1)}{2} + (m+1) = \frac{m(m+1) + 2(m+1)}{2} = \frac{(m+1)(m+2)}{2}.
    \]
  - Donc \(P(m+1)\) est vraie.
- **Conclusion :** La propriété est vraie pour tout \(n \in \mathbb{N}\).

---

## 5. Exercices d'application

### Exercice 1 : Tables de vérité
Donner la table de vérité de \((P \Rightarrow Q) \land (Q \Rightarrow P)\) et comparer avec \(P \Leftrightarrow Q\).

**Solution :**
| \(P\) | \(Q\) | \(P \Rightarrow Q\) | \(Q \Rightarrow P\) | \((P \Rightarrow Q) \land (Q \Rightarrow P)\) | \(P \Leftrightarrow Q\) |
|-------|-------|---------------------|---------------------|-----------------------------------------------|-------------------------|
| V     | V     | V                   | V                   | V                                             | V                       |
| V     | F     | F                   | V                   | F                                             | F                       |
| F     | V     | V                   | F                   | F                                             | F                       |
| F     | F     | V                   | V                   | V                                             | V                       |

**Conclusion :** \((P \Rightarrow Q) \land (Q \Rightarrow P) \equiv P \Leftrightarrow Q\).

---

### Exercice 2 : Négation de propositions
Écrire la négation des propositions suivantes :
1. \(\forall x \in \mathbb{R}, x^2 \geq 0\)
2. \(\exists x \in \mathbb{Z}, x^2 = 2\)
3. \(\forall x \in \mathbb{R}, (x > 0 \Rightarrow x^2 > 0)\)

**Solution :**
1. \(\neg (\forall x \in \mathbb{R}, x^2 \geq 0) = \exists x \in \mathbb{R}, x^2 < 0\)
2. \(\neg (\exists x \in \mathbb{Z}, x^2 = 2) = \forall x \in \mathbb{Z}, x^2 \neq 2\)
3. \(\neg (\forall x \in \mathbb{R}, (x > 0 \Rightarrow x^2 > 0)) = \exists x \in \mathbb{R}, \neg (x > 0 \Rightarrow x^2 > 0)\)  
   Or \(\neg (A \Rightarrow B) = A \land \neg B\), donc :  
   \(= \exists x \in \mathbb{R}, (x > 0) \land (x^2 \leq 0)\)

---

### Exercice 3 : Raisonnement par contraposée
Montrer par contraposée que si \(n^3\) est impair, alors \(n\) est impair.

**Solution :**
- **Contraposée :** Si \(n\) est pair, alors \(n^3\) est pair.
- Supposons \(n\) pair : \(n = 2k\) (\(k \in \mathbb{Z}\)).
- Alors \(n^3 = (2k)^3 = 8k^3 = 2(4k^3)\), qui est pair.
- **Conclusion :** La contraposée est vraie, donc l'implication initiale est vraie.

---

### Exercice 4 : Raisonnement par l'absurde
Montrer par l'absurde qu'il n'existe pas d'entier \(n\) tel que \(n^2 + 1\) soit divisible par 3.

**Solution :**
- Supposons qu'il existe \(n \in \mathbb{Z}\) tel que \(n^2 + 1 \equiv 0 \pmod{3}\).
- Alors \(n^2 \equiv -1 \equiv 2 \pmod{3}\).
- Étudions les carrés modulo 3 :
  - \(0^2 \equiv 0 \pmod{3}\)
  - \(1^2 \equiv 1 \pmod{3}\)
  - \(2^2 \equiv 4 \equiv 1 \pmod{3}\)
- Les carrés modulo 3 sont 0 ou 1, jamais 2.
- **Contradiction :** \(n^2 \equiv 2 \pmod{3}\) est impossible.
- **Conclusion :** Il n'existe pas d'entier \(n\) tel que \(n^2 + 1\) soit divisible par 3.

---

### Exercice 5 : Raisonnement par récurrence
Montrer par récurrence que pour tout \(n \in \mathbb{N}\), \(4^n - 1\) est divisible par 3.

**Solution :**
- **Initialisation (\(n=0\)) :** \(4^0 - 1 = 1 - 1 = 0\), et 0 est divisible par 3 → Vrai.
- **Hérédité :**  
  - Hypothèse de récurrence : \(4^k - 1\) est divisible par 3 pour un \(k \geq 0\).
  - Montrons pour \(k+1\) :  
    \[
    4^{k+1} - 1 = 4 \times 4^k - 1 = 4(4^k - 1) + 4 - 1 = 4(4^k - 1) + 3.
    \]
  - Par hypothèse, \(4^k - 1 = 3m\) (\(m \in \mathbb{Z}\)), donc :  
    \[
    4^{k+1} - 1 = 4 \times 3m + 3 = 3(4m + 1),
    \]
    qui est divisible par 3.
- **Conclusion :** La propriété est vraie pour tout \(n \in \mathbb{N}\).

---

### Exercice 6 : Équivalence logique
Montrer que \((P \land Q) \Rightarrow R\) est équivalent à \(P \Rightarrow (Q \Rightarrow R)\).

**Solution par table de vérité :**
| \(P\) | \(Q\) | \(R\) | \(P \land Q\) | \((P \land Q) \Rightarrow R\) | \(Q \Rightarrow R\) | \(P \Rightarrow (Q \Rightarrow R)\) |
|-------|-------|-------|---------------|-------------------------------|----------------------|-------------------------------------|
| V     | V     | V     | V             | V                             | V                    | V                                   |
| V     | V     | F     | V             | F                             | F                    | F                                   |
| V     | F     | V     | F             | V                             | V                    | V                                   |
| V     | F     | F     | F             | V                             | V                    | V                                   |
| F     | V     | V     | F             | V                             | V                    | V                                   |
| F     | V     | F     | F             | V                             | F                    | V                                   |
| F     | F     | V     | F             | V                             | V                    | V                                   |
| F     | F     | F     | F             | V                             | V                    | V                                   |

**Conclusion :** Les colonnes \((P \land Q) \Rightarrow R\) et \(P \Rightarrow (Q \Rightarrow R)\) sont identiques → Équivalence vérifiée.

---

**Fin du chapitre**  
Ce cours couvre les notions fondamentales de logique nécessaires en 1ère Bac SM. Maîtrisez ces concepts et entraînez-vous avec les exercices pour acquérir une base solide en raisonnement mathématique.