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