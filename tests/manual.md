# Calculator Manual Test Cases

## Basic Input & Display

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC01 | - [x] | Open the app | Display shows `0` |
| TC02 | - [x] | Press `5` | Display shows `5` |
| TC03 | - [x] | Press `0` repeatedly without other input | Display stays `0` |
| TC04 | - [x] | Press `5`, then `0` | Display shows `50` |
| TC05 | - [x] | Press `.` | Display shows `.` |
| TC06 | - [x] | Press `5`, then `.`, then `.` again | Display shows `5.` (no second dot appended) |
| TC07 | - [x] | Press `5`, then `.`, then `3` | Display shows `5.3` |
| TC08 | - [x] | Press `.`, then `5` | Display shows `.5` |

---

## Delete & Clear

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC09 | - [x] | Press `5`, press Delete | Display shows `0` |
| TC10 | - [x] | Press `5`, `6`, press Delete | Display shows `5` |
| TC11 | - [x] | Press Delete when display is `0` | Display stays `0` |
| TC12 | - [x] | Press `5`, `+`, `3`, press Clear | Display shows `0`, operation resets |
| TC13 | - [x] | Press Clear on fresh load | Display stays `0` |

---

## Addition

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC14 | - [ ] | `5` → `+` → `3` → `=` | `8` |
| TC15 | - [ ] | `0` → `+` → `0` → `=` | `0` |
| TC16 | - [ ] | `9` → `+` → `1` → `=` | `10` |
| TC17 | - [ ] | `1.5` → `+` → `2.5` → `=` | `4` |
| TC18 | - [ ] | `9999` → `+` → `1` → `=` | `10000` |

---

## Subtraction

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC19 | - [x] | `9` → `-` → `3` → `=` | `6` |
| TC20 | - [x] | `3` → `-` → `9` → `=` | `-6` |
| TC21 | - [x] | `5` → `-` → `0` → `=` | `5` |
| TC22 | - [x] | `0` → `-` → `5` → `=` | `-5` |

---

## Multiplication

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC23 | - [x] | `6` → `×` → `7` → `=` | `42` |
| TC24 | - [x] | `5` → `×` → `0` → `=` | `0` |
| TC25 | - [x] | `3` → `×` → `3` → `=` | `9` |
| TC26 | - [x] | `1.5` → `×` → `4` → `=` | `6` |

---

## Division

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC27 | - [x] | `9` → `/` → `3` → `=` | `3` |
| TC28 | - [x] | `10` → `/` → `4` → `=` | `2.5` |
| TC29 | - [x] | `0` → `/` → `5` → `=` | `0` |
| TC30 | - [x] | `5` → `/` → `0` → `=` | `Error` |

---

## Percent

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC31 | - [x] | `50` → `%` | `0.5` |
| TC32 | - [x] | `200` → `%` | `2` |
| TC33 | - [x] | `100` → `+` → `10` → `%` → `=` | `110` (10% of 100 = 10, then 100+10) |
| TC34 | - [x] | `200` → `-` → `50` → `%` → `=` | `100` (50% of 200 = 100, then 200−100) |

---

## Chained Operations

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC35 | - [x] | `5` → `+` → `3` → `+` | Intermediate result shown, ready for next input |
| TC36 | - [ ] | `5` → `+` → `3` → `×` → `2` → `=` | `16` |
| TC37 | - [ ] | `9` → `-` → `4` → `-` → `2` → `=` | `3` |
| TC38 | - [ ] | `2` → `+` → `=` | `4` (repeating add to self) |

---

## Edge Cases

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC39 | - [x] | Press `=` with no prior input | `0` |
| TC40 | - [x] | Press `+` with no prior input, then `5`, then `=` | `5` |
| TC41 | - [ ] | `5` → `+` → `=` | `10` |
| TC42 | - [x] | Enter a very long number (10+ digits) | Number displayed without crashing |
| TC43 | - [x] | `1` → `/` → `3` → `=` | A repeating decimal (e.g. `0.3333...`) |

---

## Error State Handling

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC44 | - [ ] | `5` → `/` → `0` → `=` → `+` → `3` → `=` | App handles gracefully, no crash | Outputs Error
| TC45 | - [ ] | `5` → `/` → `0` → `=` → `×` → `2` → `=` | App handles gracefully, no crash | Outputs Error
| TC46 | - [x] | `5` → `/` → `0` → `=` → Clear | Display resets to `0` |
| TC47 | - [x] | `5` → `/` → `0` → `=` → Delete | App handles gracefully, no crash |

---

## Negative Number Input

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC48 | - [x] | `0` → `-` → `5` → `=` | `-5` |
| TC49 | - [ ] | `0` → `-` → `5` → `+` → `3` → `=` | `-2` | Appended 3 at the end of -5 so -53
| TC50 | - [ ] | `0` → `-` → `5` → `×` → `2` → `=` | `-10` | Same issue with the append
| TC51 | - [ ] | `0` → `-` → `5` → `/` → `2` → `=` | `-2.5` | Same issue with the append

---

## Percent on Zero

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC52 | - [x] | `0` → `%` | `0` |
| TC53 | - [ ] | `5` → `+` → `0` → `%` → `=` | `5` (0% of 5 = 0, then 5+0) |
| TC54 | - [ ] | `0` → `+` → `5` → `%` → `=` | `0` (5% of 0 = 0, then 0+0) |

---

## Delete After Setting an Operator

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC55 | - [ ] | `5` → `+` → Delete | App handles gracefully, no crash |
| TC56 | - [ ] | `5` → `+` → `3` → Delete → `=` | `5 + 0 = 5` or handles gracefully |
| TC57 | - [ ] | `5` → `×` → Delete → `2` → `=` | App handles gracefully, no crash |

---

## Repeated Equals

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC58 | - [ ] | `5` → `+` → `3` → `=` → `=` | App handles gracefully, no crash |
| TC59 | - [ ] | `9` → `/` → `3` → `=` → `=` → `=` | App handles gracefully, no crash |
| TC60 | - [ ] | `2` → `×` → `3` → `=` → `=` | App handles gracefully, no crash |

---

## Large Number Arithmetic

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC61 | - [x] | `9999999999` → `+` → `1` → `=` | `10000000000` |
| TC62 | - [ ] | `9999999999` → `×` → `9999999999` → `=` | A very large number, displayed without crashing | Displays a scientific notation, not sure if this is a pass
| TC63 | - [x] | `9999999999` → `/` → `3` → `=` | `3333333333` |

---

## Floating Point Precision

| # | Done | Steps | Expected Result |
|---|------|-------|----------------|
| TC64 | - [ ] | `0.1` → `+` → `0.2` → `=` | Ideally `0.3` (known JS gotcha: may show `0.30000000000000004`) | Outputs 0.300000000000000000004
| TC65 | - [ ] | `1.005` → `×` → `100` → `=` | Ideally `100.5` (may show floating point rounding error) | Outputs 100.499999...
| TC66 | - [ ] | `0.3` → `-` → `0.1` → `=` | Ideally `0.2` (may show floating point rounding error) | Outputs 0.199999999998
