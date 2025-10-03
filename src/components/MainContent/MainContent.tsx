import React from 'react';

export const MainContent = (): React.ReactElement => {
  return (
    <main className="container page">
      <section className="stack">
        <h1>H1 - Main Heading</h1>
        <h2>H2 - Subheading</h2>
        <h3>H3 - Section Title</h3>
        <h4>H4 - Subsection Title</h4>
        <h5>H5 - Subsection</h5>
        <h6>H6 - Smallest Heading</h6>

        <p>
          Lead Paragraph – This is a highlighted introductory text with
          larger font and more weight.
        </p>

        <p>
          Normal Paragraph – This is a normal text section with the
          standard font size and standard line spacing. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </p>

        <blockquote>
          "This is a blockquote with a quote or an important statement."
        </blockquote>

        <ul>
          <li>Unordered List – First Point</li>
          <li>Unordered List – Second Point</li>
          <li>Unordered List – Third Point</li>
        </ul>

        <ol>
          <li>Ordered List – First Point</li>
          <li>Ordered List – Second Point</li>
          <li>Ordered List – Third Point</li>
        </ol>

        <p>
          <strong>Bold Text</strong> and <em>italic text</em> for emphasis.
        </p>

        <p>
          <a href="#">Link Example</a>
        </p>

        <div className="row">
          <button className="btn">Primary Button</button>
          <button className="btn-secondary">Secondary Button</button>
          <button className="btn-outline">Outline Button</button>
        </div>
      </section>

      <section className="stack">
        <h2>Media</h2>
        <div className="row">
          <img src="/assets/img/logo.png" alt="Example Image" width={200} height={200} />
          <video controls width={320}>
            <source src="" type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </div>
      </section>
    </main>
  );
};
