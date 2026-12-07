<script setup lang="ts">
const rendered = `<h3>From markdown</h3>
<p>Rendered to HTML and given as <code>html</code>. See <a href="#/fr-prose">this page</a>.</p>
<pre><code>npm install @feral-auth/vue-components</code></pre>`;
</script>

<template>
  <h2 class="text-headline-small mb-4">FrProse</h2>
  <p class="text-medium-emphasis mb-6">
    Plain markup spaced and indented like a document, with no classes on the words.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-card title="body2, the default">
        <fr-prose id="slot">
          <h1>Sowing beans</h1>
          <p>Sow after the last frost, when the soil is <strong>warm</strong>.</p>
          <h2>You will need</h2>
          <ul>
            <li>A packet of seeds</li>
            <li>Canes, 2m long</li>
          </ul>
          <h3>Steps</h3>
          <ol>
            <li>Dig a trench.</li>
            <li>
              Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save the plan, then run <code>sow</code>.
            </li>
          </ol>
          <h4>A tip</h4>
          <blockquote>Water in the morning, not at night.</blockquote>
          <table>
            <thead>
              <tr>
                <th>Variety</th>
                <th>Days</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Runner</td>
                <td>60</td>
              </tr>
              <tr>
                <td>French</td>
                <td>55</td>
              </tr>
            </tbody>
          </table>
          <img src="https://picsum.photos/seed/beans/1200/300" alt="A bean row" />
        </fr-prose>
      </fr-card>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-card title="body1, from html">
        <fr-prose id="html" variant="body1" :html="rendered" />
      </fr-card>
    </fr-col>
  </fr-row>
</template>
