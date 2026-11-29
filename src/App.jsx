import React, { useState } from 'react';

export default function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="container">
      <header className="card">
        <span className="badge">Version 1.0 • Deployed via AWS CodePipeline</span>
        <h1>AWS CI/CD Web Application</h1>
        <p>
          Automated build &amp; deployment powered by GitHub, CodeBuild, S3, CloudFront, AWS WAF, and Route 53.
        </p>

        <div className="pipeline-flow">
          <span>GitHub</span> &rarr; <span>CodePipeline</span> &rarr;{' '}
          <span>CodeBuild</span> &rarr; <span>S3</span> &rarr;{' '}
          <span>CloudFront + WAF</span>
        </div>

        <button onClick={() => setClicks(clicks + 1)}>
          Test Interactive State: {clicks}
        </button>
      </header>
    </div>
  );
}
