## 1. Understanding the backend
- Asked: explain the architecture, APIs, validation and logic without changing files
- CodeZero suggested: PUT behaves as a partial update (among other findings)
- How I verified: sent a PUT with only `location` using curl
- What I changed or rejected: no code change
- Outcome: 200 OK; name and phone were preserved




## 2. Score edge cases
- Asked: review score logic and tests for edge cases
- CodeZero suggested: future paidDate inflates the score (among others)
- How I verified: <your curl result>
- What I changed or rejected: added date validation; left timezone handling as a limitation
- Outcome: <what happened>
## 3. Frontend review
- Asked: review MerchantDetail.jsx for bugs without changing files
- CodeZero suggested: a slow Add payment request can create duplicates (plus two other issues)
- How I verified: with the fix applied, pressed Enter 3 times on a 3G-throttled network
- What I changed or rejected: disabled the button while saving; did not address the other two issues
- Outcome: one POST and one row. I did not reproduce the duplicate before the fix
