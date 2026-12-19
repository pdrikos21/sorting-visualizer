# Algorithm Lab — Sorting Visualizer

- **Τι κάνει:** Οπτικοποιεί βήμα προς βήμα 10 αλγορίθμους ταξινόμησης (μπάρες, χρώματα, μετρητές, ψευδοκώδικας) και τους εξηγεί με ενσωματωμένο οδηγό και πίνακα σύγκρισης.
- **Hooks:** `useState` (επιλογές, dataset, cursor, status), `useEffect` (playback με `setTimeout` / `clearTimeout`), `useMemo` (παραγωγή των frames και του πίνακα σύγκρισης).
- **Εκτέλεση:** `npm install` και `npm run dev`. Χωρίς backend, τα δεδομένα φορτώνονται από JSON.

Εκπαιδευτική single-page εφαρμογή React που οπτικοποιεί 10 αλγορίθμους ταξινόμησης βήμα προς βήμα
και εξηγεί πώς δουλεύει ο καθένας. Εργασία React για το Coding Factory.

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

## Οδηγός μέσα στην εφαρμογή

- **Για κάθε αλγόριθμο:** βασική ιδέα, «How it works» σε βήματα, πολυπλοκότητα, σταθερότητα, «When to use it», ψευδοκώδικας.
- **Guide:** οδηγίες χρήσης, σημασία χρωμάτων, βασικές έννοιες (stable, in place, Big-O, lower bound κ.ά.)
  και πειράματα.
- **Ζωντανή σύγκριση:** πίνακας που τρέχει και τους 10 αλγορίθμους στο ίδιο dataset και δείχνει
  comparisons, swaps, writes και steps. Με κλικ σε ένα όνομα επιλέγεται ο αλγόριθμος.

Τα κείμενα βρίσκονται σε δύο JSON (`algorithmInfo.json`, `guide.json`), ώστε το περιεχόμενο να είναι
χωριστά από τον κώδικα.

## Τεχνολογίες

React 19 και Vite. Κανένα backend, καμία άλλη βιβλιοθήκη. Οι μπάρες είναι απλά `div` με CSS.
Τα unit tests τρέχουν με τον ενσωματωμένο test runner του Node (`node --test`).

## Εκτέλεση

```bash
npm install
npm run dev      # development server
npm test         # unit tests των αλγορίθμων
npm run build    # production build στο dist/
npm run preview  # προεπισκόπηση του build
```

## Δομή

```text
src/
├── main.jsx                  # mount της εφαρμογής
├── App.jsx                   # όλο το state, playback, σύνδεση components
├── components/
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
├── data/
│   ├── algorithmInfo.json    # περιγραφές αλγορίθμων
│   └── guide.json            # περιεχόμενο οδηγού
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
- `useState`: επιλογές (αλγόριθμος, μέγεθος, ταχύτητα), αρχικό dataset, `cursor` και `status`.
- `useMemo`: παράγει τα frames μόνο όταν αλλάξει ο αλγόριθμος ή το dataset, και τον πίνακα σύγκρισης
  μόνο όταν αλλάξει το dataset.
- `useEffect`: όσο `status === 'running'` προγραμματίζει **ένα** `setTimeout` για το επόμενο frame.
  Το cleanup (`clearTimeout`) εξασφαλίζει ότι αλλαγή ταχύτητας, Pause ή unmount δεν αφήνουν διπλούς timers.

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

113 unit tests. Για κάθε αλγόριθμο: άδειος πίνακας, ένα στοιχείο, ταξινομημένος, αντίστροφος, τυχαίος,
διπλότυπα, όλα ίσα, αρνητικοί, και 200 τυχαίοι πίνακες με σταθερό seed. Ελέγχεται ότι το αποτέλεσμα είναι
ταξινομημένο με το ίδιο multiset, ότι η είσοδος μένει αμετάβλητη, ότι οι μετρητές δεν μειώνονται, ότι τα
frames είναι ανεξάρτητα snapshots, και αναμενόμενα counts σε μικρό input.

## Σύντομη περιγραφή

Το Algorithm Lab είναι μία single-page εκπαιδευτική εφαρμογή React που οπτικοποιεί 10 αλγορίθμους
ταξινόμησης βήμα προς βήμα και εξηγεί τη λειτουργία τους με ενσωματωμένο οδηγό. Χρησιμοποιεί functional
components, props, `useState` για την κατάσταση, `useEffect` για το playback και `useMemo` για την παραγωγή
των frames και του πίνακα σύγκρισης. Τα δεδομένα του οδηγού φορτώνονται από JSON. Όλα εκτελούνται τοπικά
στον browser, χωρίς backend ή βάση δεδομένων.
