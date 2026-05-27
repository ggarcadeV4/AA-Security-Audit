# Hostinger Troubleshooting Runbook

> **Purpose**: Step-by-step guide for diagnosing and resolving common Hostinger hosting issues.
> **Domains**: gandgarcade.net (Community Hub), ggarcadeai.com (Sales Funnel)
> **Quick Check**: Run `.\scripts\hostinger-dns-check.ps1` first for automated diagnostics.

---

## Decision Tree

```
Site is down
    ├─ DNS check passes?
    │   ├─ YES → Check hosting (Section 2)
    │   └─ NO  → DNS issue (Section 1)
    │
    ├─ SSL error in browser?
    │   └─ YES → SSL renewal (Section 3)
    │
    ├─ WordPress error?
    │   └─ YES → WordPress fix (Section 4)
    │
    └─ Slow but loads?
        └─ YES → Performance (Section 5)
```

---

## Section 1: DNS Issues

### Symptoms
- Site unreachable from all browsers
- `nslookup gandgarcade.net` returns no results or wrong IP
- DNS check script shows "RESOLUTION FAILED"

### Automated Check
```powershell
.\scripts\hostinger-dns-check.ps1
```

### Manual Steps
1. **Check DNS propagation**: Visit [whatsmydns.net](https://www.whatsmydns.net/) and enter the domain
2. **Expected records**:
   - gandgarcade.net → A record pointing to Hostinger IP (currently 104.18.26.246, 104.18.27.246)
   - ggarcadeai.com → A record pointing to Hostinger IP (currently 104.18.26.246)
   - MX → smtp.google.com (for email)
3. **If records are wrong**:
   - Log into Hostinger panel → Domains → DNS Zone Editor
   - Verify A records match expected IPs
   - Changes take 24-48 hours to propagate

### Via Browser Automation
```powershell
node tools/browser-mcp/browser-control.js launch
node tools/browser-mcp/browser-control.js navigate "https://hpanel.hostinger.com/domains"
node tools/browser-mcp/browser-control.js screenshot
```

---

## Section 2: Hosting Issues (Site Down, DNS OK)

### Symptoms
- DNS resolves correctly but site returns 500/502/503 error
- Other sites on same hosting work fine

### Steps
1. **Check Hostinger status page**: [status.hostinger.com](https://status.hostinger.com)
2. **Log into Hostinger panel**:
   ```powershell
   node tools/browser-mcp/browser-control.js launch
   node tools/browser-mcp/browser-control.js navigate "https://hpanel.hostinger.com"
   node tools/browser-mcp/browser-control.js screenshot
   ```
3. **Check hosting plan status**: Hosting → Dashboard → verify plan is active
4. **Check PHP version**: Hosting → Advanced → PHP Configuration
   - Ensure PHP 8.1+ for WordPress compatibility
5. **Check error logs**: Hosting → Advanced → Error Logs
   - Look for fatal PHP errors, memory limit issues

### Emergency: If hosting suspended
- Check email for billing notices
- Contact Hostinger support via live chat (fastest)
- Hostinger support: [support.hostinger.com](https://support.hostinger.com)

---

## Section 3: SSL Certificate Issues

### Symptoms
- Browser shows "Not Secure" or certificate error
- DNS check shows "SSL HANDSHAKE FAILED" or expiry within 7 days
- Users report security warnings

### Current Certificate Status
Run the DNS checker — it shows SSL expiry for all domains:
```powershell
.\scripts\hostinger-dns-check.ps1
```

### Renewal Steps
1. **Hostinger auto-renewal**: Hostinger typically auto-renews SSL via Let's Encrypt
2. **If auto-renewal failed**:
   - Log into Hostinger panel → SSL → Check certificate status
   - Click "Reinstall" or "Renew" if available
   - If using Cloudflare (current DNS shows Cloudflare IPs), SSL is managed at Cloudflare level
3. **Force renewal via Hostinger**:
   - Hosting → SSL → Delete current certificate
   - Wait 5 minutes
   - Re-install Let's Encrypt certificate
4. **Verify**: Run DNS checker again after renewal

### Expiry Monitoring
Current SSL expiry dates (as of 2026-05-27):
- gandgarcade.net: 2026-08-12 (77 days)
- www.gandgarcade.net: 2026-08-09 (74 days)
- ggarcadeai.com: 2026-08-18 (83 days)

---

## Section 4: WordPress Issues

### Symptoms
- White screen of death
- "Error establishing database connection"
- Plugin conflict after update
- Site loads but looks broken (CSS missing)

### Important Note
> **gandgarcade.net is served through Manus** — not directly from WordPress.
> Changes via WP REST API won't be visible until Manus rebuilds.

### Steps
1. **Access WordPress admin**:
   ```
   https://gandgarcade.net/wp-admin
   ```
   Or via Hostinger panel → WordPress → Dashboard

2. **White screen / PHP error**:
   - Enable WP_DEBUG: Hostinger → File Manager → `wp-config.php`
   - Change `define('WP_DEBUG', false);` to `define('WP_DEBUG', true);`
   - Reload site to see error
   - Fix error, then set back to `false`

3. **Plugin conflict**:
   - Hostinger → File Manager → `wp-content/plugins/`
   - Rename the suspected plugin folder (e.g., `problem-plugin` → `problem-plugin.disabled`)
   - Check if site recovers
   - If yes, delete the plugin and find an alternative

4. **Database error**:
   - Hostinger → Databases → Check MySQL is running
   - Verify `wp-config.php` has correct DB credentials
   - Try repairing: add `define('WP_ALLOW_REPAIR', true);` to wp-config.php
   - Visit: `https://gandgarcade.net/wp-admin/maint/repair.php`

### Rollback
- Hostinger keeps automatic backups (usually weekly)
- Hosting → Backups → Select date → Restore

---

## Section 5: Performance Issues

### Symptoms
- Site loads but is very slow (>3 seconds)
- Intermittent timeouts

### Steps
1. **Check server resources**: Hostinger panel → Hosting → Resource Usage
2. **WordPress caching**: Ensure a caching plugin is active (e.g., LiteSpeed Cache)
3. **Check for large media**: Images should be optimized (< 200KB each)
4. **CDN check**: If using Cloudflare, verify it's caching static assets
5. **PHP workers**: Hostinger → Advanced → PHP Configuration → Increase workers if available

---

## Section 6: Domain Transfer / Redirect Issues

### Current Domain Architecture
```
gandgarcade.net    → Community Hub (WordPress on Hostinger, served via Manus)
ggarcadeai.com     → Sales Funnel (React app)
```

### Planned Redirects (post-guide-migration)
```
ggarcadeai.com/emulation-guides/* → gandgarcade.net/emulation/*  (301 redirect)
```

### Setting Up 301 Redirects
1. **Via Hostinger**: Hosting → Redirects → Add redirect
   - Type: 301 (Permanent)
   - Source: `/emulation-guides/(.*)`
   - Destination: `https://gandgarcade.net/emulation/$1`

2. **Via .htaccess** (if Apache):
   ```apache
   RewriteEngine On
   RewriteRule ^emulation-guides/(.*)$ https://gandgarcade.net/emulation/$1 [R=301,L]
   ```

---

## Emergency Contacts

| Service | Contact Method | Notes |
| :--- | :--- | :--- |
| **Hostinger Support** | Live chat at hpanel.hostinger.com | Fastest response |
| **Hostinger Status** | status.hostinger.com | Check for outages first |
| **Cloudflare** (if DNS proxied) | dash.cloudflare.com | DNS/SSL managed here |
| **Manus** (site builder) | manus.app | gandgarcade.net deployment |

---

## Quick Command Reference

```powershell
# Automated DNS/SSL check (run first)
.\scripts\hostinger-dns-check.ps1

# Launch browser for manual Hostinger access
node tools/browser-mcp/browser-control.js launch
node tools/browser-mcp/browser-control.js navigate "https://hpanel.hostinger.com"

# Screenshot for documentation
node tools/browser-mcp/browser-control.js screenshot

# Full system health check
.\scripts\full-health-check.ps1
```
