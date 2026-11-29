# AWS launch checklist (zero-expense plan)

Goal: run PlayLogix's API and code judge on AWS using only the **$100 free-plan credit**, with no out-of-pocket cost. The website itself stays on Vercel (free).

**The idea:** the server is an event server, not an always-on server. It starts when you start it, runs for **1 hour**, and powers itself off. While it is off it costs only its 30 GB disk (about $2.90 a month).

---

## 1. What it will cost (Sydney, `ap-southeast-2`)

| Item | Price | Notes |
|---|---|---|
| Server `m7i-flex.large` (2 vCPU, 8 GB) | $0.1197 per hour | Free-tier eligible, no CPU-credit surprises |
| Public IPv4 address | about $0.005 per hour | Only while the server runs |
| Disk, 30 GB gp3 | about $2.90 per month | Billed even when the server is off |
| Everything else | $0 | No load balancer, no NAT, no snapshots, no Elastic IP |

- One 1-hour session is about **$0.13**.
- Your credit ($100) expires on **2027-05-29**. Disk for 6 months is about $17, leaving roughly $83, which is about 650 hours of server time.
- Prices are from AWS's price list on the day this was written. Check Billing for the real numbers.

## 2. Things only you can do

### A. DuckDNS (free address for the server), 3 minutes
The server's IP changes each time it starts, so it needs a fixed name.
1. Go to **https://www.duckdns.org** and sign in (Google or GitHub works).
2. In the box next to "sub domain", type a unique name, for example `playlogix-rohit`, and click **add domain**.
3. Copy the **token** shown at the top of the page (a long string with dashes).
4. Your server's address will be `https://<your-name>.duckdns.org`.
5. You will paste the **name** and the **token** into the server's setup script later. Keep the token private: do not post it or commit it.

### B. Billing alert email
Tell me an email address. I create an AWS Budget that emails you at $40, $70 and $90 of spend. Budgets are free.

### C. Keys you already have
Have these ready for the setup script (the same ones as in `backend/.env` on your Mac):
- Supabase URL, anon (publishable) key, and the database connection string.
- Groq key (AI), the base URL `https://api.groq.com/openai/v1`, and the model `openai/gpt-oss-120b`.

### D. Check your AWS plan
In **settings.aws.com**, look at Billing. Confirm the free-plan credits ($100) and, if you have startup credits ("Activate"), whether they show up there. Do not upgrade to the paid plan unless you decide to.

## 3. Push the code (under your name only)

All commits are authored by `techwros-200` and contain no co-author lines. Push with:
```bash
cd ~/projects/GigaBIT
git push fork playlogix-rebrand-and-deploy
```
It uses the GitHub login already saved on your Mac, so it goes out as you.

## 4. What I do on AWS (only after you give me B and A)

All in Sydney, using your `rksp_2027` profile. Nothing is created before you say go, because the billing clock starts when the server starts.
1. **Budget** with your email at $40, $70 and $90.
2. **Key pair** `playlogix-key`, saved to `~/.ssh/playlogix-key.pem` (permissions `400`).
3. **Security group** `playlogix-sg`: port 22 only from your current IP, ports 80 and 443 from anywhere. Nothing else is opened. Judge0 stays private on the server.
4. **Server**: Ubuntu 24.04 x86, `m7i-flex.large`, 30 GB gp3 disk, shutdown behavior **stop**, no Elastic IP.
5. I give you the server's instance id and public address.

## 5. First setup on the server (you, about 25 minutes, once)

1. Connect: `ssh -i ~/.ssh/playlogix-key.pem ubuntu@<server public IP>` (or use EC2 Instance Connect in the AWS console).
2. Paste the one setup command:
   ```bash
   bash <(curl -fsSL https://raw.githubusercontent.com/techwros-200/PlayLogix/playlogix-rebrand-and-deploy/deploy/setup-vm.sh)
   ```
3. Answer the prompts:
   - DuckDNS name (without `.duckdns.org`) and token.
   - Supabase URL, key and database string.
   - AI service: type `openai`, then `https://api.groq.com/openai/v1`, your Groq key, and `openai/gpt-oss-120b`.
   - Vercel URL: leave blank for now.
4. It downloads Judge0 once (about 14 GB), shrinks it to about 3.6 GB, starts everything, and **schedules the 1-hour shutdown**. When it finishes it prints your API address.
5. Open `https://<your-name>.duckdns.org/docs`. You should see the API docs.

## 6. Connect the website (you, 10 minutes, once)

1. **Vercel**: import `techwros-200/PlayLogix`, set **Root Directory** to `frontend`, and the production branch to `playlogix-rebrand-and-deploy`. Add:
   - `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL=https://<your-name>.duckdns.org`
2. Copy your Vercel URL.
3. On the server, run the setup command again and paste the Vercel URL at the `CORS_ORIGINS` prompt. Press Enter on everything else.
4. **Supabase** → Authentication → URL Configuration: set the Site URL to your Vercel URL and add it to the redirect list.
5. Sign up on the Vercel site (the first account becomes admin), run a problem, and try the Complexity tab.

## 7. Every time you use it (the routine)

1. **Start the server:** AWS console → EC2 → Instances → select it → Instance state → **Start**. Or in a terminal:
   ```bash
   aws ec2 start-instances --instance-ids <instance-id> --profile rksp_2027 --region ap-southeast-2
   ```
2. **Wait about 2 minutes.** The server updates its DuckDNS address on boot, the containers start by themselves, and HTTPS becomes ready.
3. **Use the site.** The server powers off **1 hour after it boots**.
4. **Need longer?** On the server: `sudo shutdown -h +60` (adds another hour from now). To cancel the shutdown: `sudo shutdown -c`.
5. **Containers did not come up?** On the server:
   ```bash
   cd ~/PlayLogix/deploy && sudo docker compose up -d
   ```
6. **If you finish early,** stop it yourself: `sudo shutdown -h now`, or Instance state → Stop in the console.

## 8. Staying at zero cost

- Check **Billing → Credits** now and then, and the budget emails.
- **Never** allocate an Elastic IP, a load balancer or a NAT gateway for this project. They bill even when the server is off.
- When you are completely done, delete everything so nothing bills: EC2 → Instances → **Terminate**, then EC2 → Volumes (the disk should delete with it), then delete the key pair and security group.
- The free plan ends on **2027-05-29** when the credits expire.

## 9. If something fails

| Symptom | What to check |
|---|---|
| `https://<name>.duckdns.org/docs` does not load | Wait 2 more minutes. Then `cat ~/duckdns.log` on the server (it should say `OK`) and `sudo docker compose logs caddy api` in `~/PlayLogix/deploy`. |
| The site loads but running code fails | `sudo docker compose logs server workers`, and run `cd ~/PlayLogix/backend && python3 check_judge0.py` if Python is set up there. |
| The site says "Failed to fetch" | `VITE_API_URL` in Vercel is wrong or missing, or `CORS_ORIGINS` on the server lacks your Vercel URL. |
| SSH is refused | Your home IP changed. Ask me to update the security group, or use EC2 Instance Connect. |
| The server stopped by itself | That is the 1-hour safety stop. Start it again (section 7). |
