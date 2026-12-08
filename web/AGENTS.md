# DgCin Angular requirements

- Preserve the supplied logo artwork and the user-facing spelling DgCin.
- Keep the splash and Home in the approved blue/green visual language. Home has no redundant Home heading; carousel auto-advances right-to-left with dots, no arrows/play control, and cleans up timers when destroyed.
- Check Your Score navigates to the monthly score form using Angular hash routes.
- Keep score arithmetic separate from UI. Parameter/platform mappings come from the supplied v1.2 PDF; event conversions and the five sample platform values are demo assumptions and must be labeled as such.
- Never penalize COD versus online payment simply for the payment method. Do not double-count posts that are both restricted and bad-content flagged.
- Keep missing platforms neutral, not renormalized. All-zero observed values with demo assumptions off must be exactly 350. Validate integer counts and relationships.
- Do not upload or persist form inputs. Add no trackers, secrets, OTP or unrelated app features.
- GitHub target: DGCIN/dgcin-app branch webApp; inspect the branch before modifying it, preserve existing files, and do not claim deployment until the run succeeds.
