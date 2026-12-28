import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Whisk 2 cups flour, 2 tbsp sugar, 2 tsp baking powder, 1/2 tsp soda, salt, 1 3/4 cups buttermilk, 2 eggs; rest 10 min, fry on medium till bubbles pop, flip once — brown butter is the trick.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
