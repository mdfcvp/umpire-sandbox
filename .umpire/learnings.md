# What Umpire has learned about this repository

Proposed by Umpire and accepted by people. Builders and planners read this.
- The fee waiver checkbox field uses the name 'feeWaiverRequested' and type 'checkbox' with label 'Request fee waiver' (GAUNTLET-1796)
- Tests in test/forms.test.js verify field properties by finding the field by name and asserting on its attributes (GAUNTLET-1796)
- Additive form changes require preserving existing tests while adding new ones (GAUNTLET-1796)
