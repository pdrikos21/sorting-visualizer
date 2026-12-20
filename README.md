# Algorithm Lab — Sorting Visualizer

**Live demo:** https://pdrikos21.github.io/sorting-visualizer/

- **Τι κάνει:** Οπτικοποιεί βήμα προς βήμα 10 αλγορίθμους ταξινόμησης (μπάρες, χρώματα, μετρητές, ψευδοκώδικας) και τους εξηγεί με ενσωματωμένο οδηγό και πίνακα σύγκρισης, στα **αγγλικά και στα ελληνικά**.
- **Hooks:** `useState` (επιλογές, dataset, cursor, status, γλώσσα), `useEffect` (playback με `setTimeout` / `clearTimeout`, αποθήκευση γλώσσας), `useMemo` (παραγωγή των frames, πίνακα σύγκρισης και μεταφράσεων), `useContext` (η γλώσσα φτάνει σε όλα τα components).
- **Εκτέλεση:** `npm install` και `npm run dev`. Χωρίς backend· τα δεδομένα φορτώνονται από JSON.

Εργασία React για το Coding Factory.

## Τι κάνει

- Τυχαίος πίνακας θετικών ακεραίων (10–100), μέγεθος 5–60 στοιχεία (προεπιλογή 20).
- 10 αλγόριθμοι σε τρεις κατηγορίες:
  - **Simple, O(n²):** Bubble (early exit), Cocktail Shaker, Selection, Insertion (shifts)
  - **Efficient, O(n log n):** Shell, Merge (top-down), Quick (Lomuto), Heap
  - **Non-comparison:** Counting, Radix (LSD, base 10)
- Start / Pause / Resume, Next step, Reset (ίδιο array), Shuffle (νέο array), ταχύτητα 50–1000 ms ανά βήμα.
- Μετρητές: comparisons, swaps, writes, step και progress.
- Χρώματα κατάστασης με legend. Στους Merge, Quick, Heap και Cocktail οι μπάρες εκτός του τμήματος
  που επεξεργάζεται ο αλγόριθμος εμφανίζονται σκοτεινές.
- Μήνυμα που εξηγεί κάθε βήμα και highlight της γραμμής ψευδοκώδικα που εκτελείται.
- **Δύο γλώσσες (EN / ΕΛ):** αυτόματη ανίχνευση από τον browser, αποθήκευση της επιλογής.

## Οδηγός μέσα στην εφαρμογή

- **Για κάθε αλγόριθμο:** βασική ιδέα, «How it works» σε βήματα, πολυπλοκότητα, σταθερότητα, «When to use it», ψευδοκώδικας.
- **Guide:** οδηγίες χρήσης, σημασία χρωμάτων, βασικές έννοιες (stable, in place, Big-O, lower bound κ.ά.)
  και πειράματα.
- **Ζωντανή σύγκριση:** πίνακας που τρέχει και τους 10 αλγορίθμους στο ίδιο dataset και δείχνει
  comparisons, swaps, writes και steps. Με κλικ σε ένα όνομα επιλέγεται ο αλγόριθμος.

## Μεταφράσεις

- Οι αλγόριθμοι δεν παράγουν κείμενο: κάθε frame κρατά ένα μήνυμα ως `{ key, params }`
  (π.χ. `msg('msg.compare', { a: 42, b: 18 })`) και το UI το μεταφράζει με τα λεξικά `src/i18n/en.js` και `el.js`.
  Έτσι η αλλαγή γλώσσας δεν ξανατρέχει κανέναν αλγόριθμο.
- Τα κείμενα των JSON γράφονται και στις δύο γλώσσες: `{ "en": ..., "el": ... }`.
- Ο ψευδοκώδικας και οι πολυπλοκότητες μένουν όπως είναι, επειδή είναι κώδικας.

## Τεχνολογίες

React 19 και Vite. Κανένα backend, καμία άλλη βιβλιοθήκη. Οι μπάρες είναι απλά `div` με CSS.
Τα unit tests τρέχουν με τον ενσωματωμένο test runner του Node (`node --test`).

## Εκτέλεση

```bash
npm install
npm run dev      # development server
npm test         # unit tests
npm run build    # production build στο dist/
npm run preview  # προεπισκόπηση του build
```

## Δομή

```text
src/
├── main.jsx                  # mount της εφαρμογής
├── App.jsx                   # όλο το state, playback, γλώσσα, σύνδεση components
├── components/
│   ├── LanguageSwitch.jsx    # EN / ΕΛ
│   ├── ControlPanel.jsx      # select ανά κατηγορία, sliders, κουμπιά (μόνο callbacks)
│   ├── ArrayVisualizer.jsx   # μπάρες, μήνυμα βήματος, legend
│   ├── ArrayBar.jsx          # μία μπάρα
│   ├── Statistics.jsx        # μετρητές και πρόοδος
│   ├── AlgorithmInfo.jsx     # ιδέα, βήματα, complexity, ψευδοκώδικας
│   └── Guide.jsx             # οδηγός και πίνακας σύγκρισης
├── algorithms/
│   ├── recorder.js           # κοινή καταγραφή frames, μετρητών και ενεργού τμήματος
│   ├── bubbleSort.js, cocktailSort.js, selectionSort.js, insertionSort.js
│   ├── shellSort.js, mergeSort.js, quickSort.js, heapSort.js
│   ├── countingSort.js, radixSort.js
│   └── index.js              # registry, generateArray, compareAll
├── i18n/                     # en.js, el.js, translate, React context
├── data/
│   ├── algorithmInfo.json    # περιγραφές αλγορίθμων (EN / ΕΛ)
│   └── guide.json            # περιεχόμενο οδηγού (EN / ΕΛ)
└── styles.css
tests/
└── sorting.test.js
```

## Σχεδιαστικές επιλογές

**Διαχωρισμός λογικής και UI.** Κάθε αλγόριθμος είναι pure JavaScript function χωρίς React, DOM ή timers.
Δέχεται τον πίνακα, δουλεύει σε αντίγραφο και επιστρέφει λίστα από *frames*. Κάθε frame είναι πλήρες
snapshot: τιμές, ενέργεια (`initial`, `compare`, `select`, `swap`, `write`, `mark`, `complete` και
επεξηγηματικές ενέργειες όπως `split`, `merge`, `pivot`, `heapify`, `gap`, `count`, `radix`), ενεργοί δείκτες,
οριστικές θέσεις, ενεργό τμήμα, σωρευτικοί μετρητές, μήνυμα και γραμμή ψευδοκώδικα.

**React hooks.**
- `useState`: επιλογές (αλγόριθμος, μέγεθος, ταχύτητα), αρχικό dataset, `cursor`, `status` και γλώσσα.
- `useMemo`: παράγει τα frames μόνο όταν αλλάξει ο αλγόριθμος ή το dataset, τον πίνακα σύγκρισης
  μόνο όταν αλλάξει το dataset, και τις βοηθητικές συναρτήσεις μετάφρασης μόνο όταν αλλάξει η γλώσσα.
- `useEffect`: όσο `status === 'running'` προγραμματίζει **ένα** `setTimeout` για το επόμενο frame.
  Το cleanup (`clearTimeout`) εξασφαλίζει ότι αλλαγή ταχύτητας, Pause ή unmount δεν αφήνουν διπλούς timers.
  Ένα δεύτερο effect αποθηκεύει τη γλώσσα και ενημερώνει το `lang` της σελίδας.
- `useContext` (μέσω `useI18n()`): κάθε component παίρνει τη γλώσσα χωρίς props σε κάθε επίπεδο.

Ο τρέχων πίνακας, οι μετρητές και η πρόοδος **δεν** είναι ξεχωριστό state: προκύπτουν από `frames[cursor]`,
οπότε δεν υπάρχουν ασυνεπείς πηγές αλήθειας.

**Κανόνες μέτρησης.**
- Comparison: μόνο πραγματική σύγκριση τιμών, όχι έλεγχοι βρόχων. Counting και Radix κάνουν 0 συγκρίσεις.
- Swap: ανταλλαγή δύο διαφορετικών θέσεων (ποτέ self-swap) και μετρά 2 writes.
- Write: μία εγγραφή στον κύριο πίνακα (shift, αντιγραφή από buffer του Merge/Counting/Radix).
- Progress: `cursor / (frames.length - 1)`.

**Finalized.** Πράσινη γίνεται μια μπάρα μόνο όταν η θέση της είναι οριστική για τον αλγόριθμο
(π.χ. pivot στο Quick, μέγιστο στο Heap). Στους Insertion, Shell, Merge, Counting και Radix
οι θέσεις οριστικοποιούνται μόνο στο τέλος.

## Tests

118 unit tests. Για κάθε αλγόριθμο: άδειος πίνακας, ένα στοιχείο, ταξινομημένος, αντίστροφος, τυχαίος,
διπλότυπα, όλα ίσα, αρνητικοί, και 200 τυχαίοι πίνακες με σταθερό seed. Ελέγχεται ότι το αποτέλεσμα είναι
ταξινομημένο με το ίδιο multiset, ότι η είσοδος μένει αμετάβλητη, ότι οι μετρητές δεν μειώνονται, ότι τα
frames είναι ανεξάρτητα snapshots, αναμενόμενα counts σε μικρό input, και ότι κάθε μήνυμα και κάθε κείμενο
υπάρχει και στις δύο γλώσσες.