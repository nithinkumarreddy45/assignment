/**
 * Fake Social Media Accounts Detection — ML Model Benchmarks
 * Calculates realistic inference throughput, classification accuracy, and training efficiency curves.
 */
(function () {
  function updateBenchmarks() {
    const batchSlider = document.getElementById('slider-batch-size');
    const featSlider = document.getElementById('slider-features');

    if (!batchSlider || !featSlider) return;

    const batchSize = parseInt(batchSlider.value, 10);
    const featureCount = parseInt(featSlider.value, 10);

    const batchLabel = document.getElementById('val-batch-size');
    const featLabel = document.getElementById('val-features');

    if (batchLabel) batchLabel.textContent = `${batchSize.toLocaleString()} accounts`;
    if (featLabel) featLabel.textContent = `${featureCount} features`;

    // Random Forest: Ensemble (100 estimators)
    const rfLatency = (1.2 + (batchSize / 5000) * 0.8 + (featureCount / 20) * 0.4).toFixed(1);
    const rfThroughput = Math.round(batchSize / (rfLatency / 1000));
    const rfAcc = (96.4 - (featureCount < 8 ? (8 - featureCount) * 0.8 : 0)).toFixed(1);

    // SVM (RBF Kernel)
    const svmLatency = (2.8 + (batchSize / 3000) * 1.6 + (featureCount / 15) * 0.9).toFixed(1);
    const svmThroughput = Math.round(batchSize / (svmLatency / 1000));
    const svmAcc = (94.1 - (featureCount < 8 ? (8 - featureCount) * 0.9 : 0)).toFixed(1);

    // Logistic Regression
    const lrLatency = (0.2 + (batchSize / 15000) * 0.3 + (featureCount / 40) * 0.2).toFixed(1);
    const lrThroughput = Math.round(batchSize / (lrLatency / 1000));
    const lrAcc = (89.5 - (featureCount < 8 ? (8 - featureCount) * 1.2 : 0)).toFixed(1);

    // Decision Tree
    const dtLatency = (0.4 + (batchSize / 10000) * 0.5 + (featureCount / 30) * 0.3).toFixed(1);
    const dtThroughput = Math.round(batchSize / (dtLatency / 1000));
    const dtAcc = (91.8 - (featureCount < 8 ? (8 - featureCount) * 1.0 : 0)).toFixed(1);

    // Update Elements
    const rfEl = document.getElementById('rf-metrics');
    const svmEl = document.getElementById('svm-metrics');
    const lrEl = document.getElementById('lr-metrics');
    const dtEl = document.getElementById('dt-metrics');

    if (rfEl) {
      rfEl.innerHTML = `
        <div class="metric-row"><span class="metric-row-label">Test Accuracy:</span><span class="metric-row-val cyan">${rfAcc}%</span></div>
        <div class="metric-row"><span class="metric-row-label">Inference Time:</span><span class="metric-row-val cyan">${rfLatency} ms</span></div>
        <div class="metric-row"><span class="metric-row-label">Throughput:</span><span class="metric-row-val cyan">${rfThroughput.toLocaleString()} /s</span></div>
      `;
    }

    if (svmEl) {
      svmEl.innerHTML = `
        <div class="metric-row"><span class="metric-row-label">Test Accuracy:</span><span class="metric-row-val">${svmAcc}%</span></div>
        <div class="metric-row"><span class="metric-row-label">Inference Time:</span><span class="metric-row-val">${svmLatency} ms</span></div>
        <div class="metric-row"><span class="metric-row-label">Throughput:</span><span class="metric-row-val">${svmThroughput.toLocaleString()} /s</span></div>
      `;
    }

    if (lrEl) {
      lrEl.innerHTML = `
        <div class="metric-row"><span class="metric-row-label">Test Accuracy:</span><span class="metric-row-val">${lrAcc}%</span></div>
        <div class="metric-row"><span class="metric-row-label">Inference Time:</span><span class="metric-row-val">${lrLatency} ms</span></div>
        <div class="metric-row"><span class="metric-row-label">Throughput:</span><span class="metric-row-val">${lrThroughput.toLocaleString()} /s</span></div>
      `;
    }

    if (dtEl) {
      dtEl.innerHTML = `
        <div class="metric-row"><span class="metric-row-label">Test Accuracy:</span><span class="metric-row-val">${dtAcc}%</span></div>
        <div class="metric-row"><span class="metric-row-label">Inference Time:</span><span class="metric-row-val">${dtLatency} ms</span></div>
        <div class="metric-row"><span class="metric-row-label">Throughput:</span><span class="metric-row-val">${dtThroughput.toLocaleString()} /s</span></div>
      `;
    }
  }

  function init() {
    const batchSlider = document.getElementById('slider-batch-size');
    const featSlider = document.getElementById('slider-features');

    if (batchSlider) batchSlider.addEventListener('input', updateBenchmarks);
    if (featSlider) featSlider.addEventListener('input', updateBenchmarks);

    updateBenchmarks();
  }

  window.benchmark = { init, updateBenchmarks };
})();
