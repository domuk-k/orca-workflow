// One contender in the lock race: waits for the shared start time, tries the lock, says whether
// it won, and a winner holds it a moment and exits without releasing, as a dying engine would.
import { JournalRefused, takeLock } from "../../../src/workflow/journal";

const [path = "", at = "0"] = process.argv.slice(2);
while (Date.now() < Number(at)) {}
try {
  takeLock(path);
  console.log("won");
  await Bun.sleep(150);
} catch (error) {
  console.log(error instanceof JournalRefused ? "lost" : `error ${error}`);
}
process.exit(0);
