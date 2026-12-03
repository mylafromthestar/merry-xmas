# Spin the Wheel 🎡 (n8n)

The wheel page is a plain static site. The result of each spin is decided by an **n8n workflow**.

```
Browser  --POST-->  n8n Webhook  -->  Code node (decides prize)  -->  Respond to Webhook  -->  Browser spins to that amount
```

Prizes and odds (set in the Decide Prize node):

| Prize | Chance |
| --- | --- |
| ₱50 | 95% |
| ₱100 | 5% |
| ₱200 | 1% |
| ₱500 | 0.05% |
| ₱1000 | 0.01% |

These add up to 101.06%, so the code scales them to 100%. The real chances are about 94.0%, 4.95%, 0.99%, 0.05% and 0.01%.

## 1. Set up the workflow in n8n

1. In n8n, create a new workflow.
2. Open the `...` menu (top right) → **Import from file** → choose `workflow.json`.
   - Or: paste the contents of `workflow.json` onto the canvas with Ctrl/Cmd+V.
3. Open the **Spin Webhook** node and copy the **Production URL**
   (it looks like `https://your-n8n.example.com/webhook/wheel-spin`).
4. **Activate** the workflow (toggle at top right). The Production URL only works while the workflow is active.

The workflow has three nodes:

| Node | What it does |
| --- | --- |
| Spin Webhook | Receives the POST when someone spins. Responds via the last node. |
| Decide Prize | Code node (`code-node.js`). Returns `{ "value": 50 }`. |
| Send Result | Sends that JSON back to the page. |

## 2. Connect the site

Open `site/script.js` and replace the placeholder near the top:

```js
const WEBHOOK_URL = "https://your-n8n.example.com/webhook/wheel-spin";
```

Then open `site/index.html` in a browser, or host the `site/` folder anywhere
(GitHub Pages, Netlify, Cloudflare Pages…).

## Changing the odds

Edit the `ODDS` list at the top of the **Decide Prize** code node. Each line is a prize and its percentage.
The numbers don't need to add up to exactly 100.

To force one result for every spin, set `FIXED_PRIZE` (e.g. `50` or `200`). Leave it as `null` to use the odds.

Save the workflow after editing. The site doesn't need to change.

## Testing

- Use the **Test URL** (`/webhook-test/...`) only while clicking *Listen for test event* in n8n.
- For the real site, always use the **Production URL** (`/webhook/...`) with the workflow active.
- Quick check from a terminal:
  ```bash
  curl -X POST https://your-n8n.example.com/webhook/wheel-spin
  # {"value":50}
  ```

## Troubleshooting

- **"Can't reach the wheel" alert:** wrong URL, workflow not active, or you used the Test URL.
- **Browser console shows a CORS error:** in the Spin Webhook node, open *Options* → *Allowed Origins (CORS)* and set `*` (or your site's address).
- **Wheel works but lands on the wrong slice amount:** the `PRIZES` list in the Code node must match the amounts in `site/script.js`.

## Files

- `workflow.json` – import this into n8n
- `code-node.js` – the same code that's inside the Decide Prize node
- `site/` – the wheel page (`index.html`, `style.css`, `script.js`)
