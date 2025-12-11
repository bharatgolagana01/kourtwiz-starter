import React from "react";

const supportPageStyles = `
  :root{--bg:#f7f9fb;--card:#ffffff;--accent:#0f62fe;--muted:#6b7280;--radius:12px}
  *{box-sizing:border-box}
  body{font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial; margin:0;background:var(--bg);color:#111}
  .container{max-width:900px;margin:40px auto;padding:24px}
  header{display:flex;align-items:center;gap:16px}
  .logo{width:56px;height:56px;border-radius:10px;background:linear-gradient(135deg,var(--accent),#5aa0ff);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:20px}
  h1{margin:0;font-size:24px}
  p.lead{color:var(--muted);margin:8px 0 20px}

  .grid{display:grid;grid-template-columns:1fr 320px;gap:20px}
  .card{background:var(--card);border-radius:var(--radius);padding:18px;box-shadow:0 6px 18px rgba(16,24,40,0.06)}

  .contact h2{margin-top:0}
  .row{display:flex;gap:10px;margin:10px 0}
  .btn{display:inline-block;padding:10px 14px;border-radius:10px;text-decoration:none;font-weight:600}
  .btn-primary{background:var(--accent);color:#fff}
  .btn-ghost{background:transparent;border:1px solid #e6eefc;color:var(--accent)}

  label{display:block;font-size:13px;color:var(--muted);margin-bottom:6px}
  input[type=text],input[type=email],textarea{width:100%;padding:10px;border-radius:8px;border:1px solid #e6e9ef;font-size:14px}
  textarea{min-height:120px;resize:vertical}

  .faq h3{margin-top:0}
  .accordion{margin-top:12px}
  .acc-item{border-top:1px solid #f1f4f8}
  .acc-btn{width:100%;padding:14px;text-align:left;background:transparent;border:0;cursor:pointer;font-size:15px;display:flex;justify-content:space-between;align-items:center}
  .acc-panel{padding:0 14px 18px;display:none;color:var(--muted);line-height:1.5}

  .meta a{display:block;margin:6px 0;color:var(--accent);text-decoration:none}
  footer{margin-top:28px;text-align:center;color:var(--muted);font-size:13px}

  @media (max-width:860px){
    .grid{grid-template-columns:1fr}
    .container{margin:20px;padding:16px}
  }
`;

const SupportPage: React.FC = () => {
  return (
    <>
      <style>{supportPageStyles}</style>

      <main className="container">
        <header>
          <div className="logo">KW</div>
          <div>
            <h1>Kourtwiz Support</h1>
            <p className="lead">
              Get help, request account deletion, or access policies.
            </p>
          </div>
        </header>

        <section className="card" style={{ marginTop: 20 }}>
          <h2>Contact Support</h2>
          <p style={{ color: "var(--muted)" }}>
            For issues or questions, reach us directly at:
          </p>
          <a className="btn btn-primary" href="mailto:support@kourtwiz.com">
            support@kourtwiz.com
          </a>

          <hr
            style={{
              margin: "20px 0",
              border: "none",
              borderTop: "1px solid #f1f4f8",
            }}
          />

          <h3>Quick Links</h3>
          <ul
            style={{
              paddingLeft: 18,
              lineHeight: 1.7,
              color: "var(--muted)",
            }}
          >
            <li>
              <a href="/privacy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms">Terms of Service</a>
            </li>
            <li>
              <a href="mailto:support@kourtwiz.com?subject=Account%20Deletion%20Request">
                Request Account &amp; Data Deletion
              </a>
            </li>
          </ul>

          <h3 style={{ marginTop: 24 }}>FAQs</h3>
          <ul
            style={{
              paddingLeft: 18,
              lineHeight: 1.7,
              color: "var(--muted)",
            }}
          >
            <li>Reset Password: Login → Forgot Password</li>
            <li>Delete Account: Profile → Settings → Delete Account</li>
            <li>App Version: Profile → Settings → About</li>
          </ul>
        </section>

        <footer>
          <div
            style={{
              maxWidth: 700,
              margin: "20px auto",
              color: "var(--muted)",
            }}
          >
            For more details on how we handle data, please review our{" "}
            <a href="/privacy">Privacy Policy</a>.
          </div>
          <div style={{ color: "var(--muted)", marginTop: 6 }}>
            © Kourtwiz — All rights reserved.
          </div>
        </footer>
      </main>
    </>
  );
};

export default SupportPage;
