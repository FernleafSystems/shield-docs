# Shield documentation map

[The route map](routes.csv) covers the [public sitemap](https://help.getshieldsecurity.com/sitemap.xml) on 29 December 2026. The proposed site keeps the help hostname. No pages or redirects are live from this work.

| Source | Count | Proposed destination |
| --- | ---: | --- |
| Home | 1 | Documentation home |
| Collections and categories | 25 + 109 | 34 shared topic overviews |
| Articles | 358 | 358 separate Markdown files |
| Additional public link outside the sitemap | 1 | Existing external Support Home |

## Sidebar structure

Counts include articles only. Show Upgrade guides and Discontinued options as overview links only in the sidebar. Each overview lists its 38 articles. For other topics, show articles in collapsible groups. Keep the sidebar to three levels at most (section, topic, article).

```text
Start Here (17)
  Basics                 Check system requirements · Open the guided setup wizard
  ShieldPRO              Activate a license · Manage site licenses
  Getting help           Contact ShieldPRO support · Find the error logs
Guides (165)
  Regain access          Clear an IP block and prevent repeats
  Import/Export          Overview
    Back up settings to a file             #466
    Copy settings from staging to live     #394
    Set up automatic network sync          #129
  Scan results and recovery · Backups and restores · Custom rule recipes
  Installation and updates · Compatibility · Troubleshooting
  Templates and emails · Developer guides · Billing
  Upgrade guides (38) · Discontinued options (38)
Components (176)
  General settings · Tools · Security Admin · Firewall · APIs and WordPress settings
  IP blocking · Bot detection · Scans · Login protection · Two-factor authentication
  Users and sessions · Comment spam · HTTP headers · Activity and traffic logs
  Custom rules · Forms and integrations · Reports · ShieldBACKUPS
```

The [Import/Export overview](../src/content/docs/guides/import-export/index.md) links to the three articles above. [Category 804](https://help.getshieldsecurity.com/category/804-importexport) lists #394 and #129. [The settings backup guide](https://help.getshieldsecurity.com/article/466-how-to-create-a-backup-of-your-shieldpro-plugin-settings) comes from general FAQ. Site backups belong with ShieldBACKUPS. File import, client approval and sync selection are sections of [#129](https://help.getshieldsecurity.com/article/129-how-to-create-shield-security-network-with-automatic-import-export-feature). Separate task pages for these would be new work. Keep #129 intact.

## Using the CSV

- Read UTF-8 CSV in row order. Filter `kind=article` for import. Match on `kind` and numeric `id`, preserve `source` and `source_title` for reconciliation, and use `label` for the sidebar text. Keep `markdown` and `canonical` stable when titles or menu positions change.
- Group by `section` and `topic`. Write each distinct `index.md` once. On each overview link its own articles first. Use the space-separated `parent_ids` to trace moves. You can link a moved article directly from its original category overview. If a child category moved to another topic, link only its overview from the collection page (for example, Tools links to Import/Export). Skip duplicate links and self-links. Eight articles have two categories. Each has one primary home.
- Two empty categories are absent from their collection menus. Security Profiles (#815) leads to Basics with #816, and Activity Log Options (#107) leads to Activity and traffic logs. Keep discontinued articles clearly marked and apart from current instructions.
- Look up the exact source or any space-separated URL in `aliases` first. The 513 aliases include three historical plugin paths from Shield 19.0.1 and 262 exact `-support-redirect` paths matched by kind and ID (244 articles and 18 collections). We inferred 16 of the 18 collection paths from the local Helpdesk-Redirector folder map. Their use on the live redirector is unconfirmed. Other aliases include public short links, older support routes, intermediate redirects and page two of Discontinued. Only routes on the help host can be handled there. Keep other hosts for link rewriting or separate follow-up. Match legacy support queries before removing query parameters. Preserve useful fragments where the heading survives.
- Treat a final slash as optional on input. Emit the recorded HTTPS URL with one final slash. Serve home directly to avoid a self-redirect. The one `external` row preserves the Support Home menu link and support email destination without creating a page.
- For old bookmarks with changed slugs, propose resolving a single `/{kind}/{number}-…` segment by its known kind and ID after exact matches. Bare numeric paths are unreliable on the old site. Treat any bare-ID support as new behaviour. Leave unknown IDs unresolved. Private articles, actual bookmarks, traffic and historical fragment targets cannot be inferred from the sitemap.

## Convert an export privately

Use Node 24 and `npm ci` in the repository root. Supply **only approved published articles** in a separate, read-only directory. The map checks identity but cannot tell whether a revision is public. Each UTF-8 `<number>.json` must contain only `number`, `publicUrl` (the mapped source URL), `name`, `text` (article body HTML without the page title, print control or site furniture) and optionally `modifiedAt`. No API access is needed.

Create an empty private work directory alongside the export, outside Git. Run from the repository root with the two directories as arguments.

```sh
node migration/import.mjs ../published-export ../conversion-work
```

- Inspect `review.json` by article number. Reference numbers count links and images together in source order, starting at 1. Check the totals against the intended batch. Unmapped or mismatched records are rejected. Missing files are not inferred. On HTTP 429 the run stops. Wait before resuming with the same command.
- `site/` contains proposed files only. Existing repository articles and existing output are always skipped. Keep `baseline.json` for source and Markdown change detection. To inspect a revision, run into a fresh directory and compare manually. The Markdown in `src/content/docs/` is authoritative. Compare published revisions with it and merge edits by hand.
- Only recognised Help Scout assets are fetched, sequentially, with a private `cache/`. Inline images use `src/assets/`. Linked originals and PDF or ZIP downloads use `public/downloads/` so links can address the original bytes. Review every image, animation, filename, attachment and its metadata before use. Supply missing alt text. Check the [screenshot checklist](replacement-screenshots.md) for deliberate omissions. Leave excluded originals out of both image directories and use reviewed new captures where needed.
- Review anonymised addresses, possible personal details, obsolete instructions, code, complex tables, removed embeds and unresolved links against the source. External links are not crawled. Never publish the work directory. Copy only reviewed new files, preserving their relative paths. Complete the topic overviews and sidebar from the map, then build and check the links, fragments and search index together.

## Recheck the snapshot

From this directory in PowerShell, an unchanged sitemap produces no differences or duplicate groups. The article counts should be 17, 165 and 176. Recheck changed categories against their public article links, including pagination, and follow aliases to their final canonical tags before changing destinations.

```powershell
$rows = Import-Csv -Encoding UTF8 ./routes.csv
$site = $rows | Where-Object kind -ne external
$xml = [xml](Invoke-RestMethod https://help.getshieldsecurity.com/sitemap.xml)
Compare-Object $xml.urlset.url.loc $site.source -CaseSensitive
$articles = $site | Where-Object kind -eq article
$articles | Group-Object section | Select-Object Name, Count
foreach ($field in 'id','markdown','canonical') {
    $articles | Group-Object $field | Where-Object Count -gt 1
}
$inputs = foreach ($row in $rows) { $row.source; $row.aliases -split ' ' }
$inputs | Where-Object { $_ } | Group-Object { $_.TrimEnd('/') } | Where-Object Count -gt 1
```
