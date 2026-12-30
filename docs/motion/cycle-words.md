<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Text</sub>

# Cycle Words

One word after another passes through the same place in a sentence.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.cycleWords` |
| **Category** | Text |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#cycle-words) |

## Signature

```js
Shaderfield.motion.cycleWords(el, words, { hold })
```

| Argument | Description |
|---|---|
| `el` | The place for the word, as an inline block. |
| `words` | A list of words. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `hold`: Seconds a word stays. Default 0.9.

Give the element a width that fits the longest word, so the sentence does not jump.

## Example

```js
Shaderfield.motion.cycleWords(slot, ["design", "motion", "sound"], { hold: 0.9 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
