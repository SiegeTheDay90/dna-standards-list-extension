console.log("Injected Script: ");
const desc_dict = {};

// Build a dictionary mapping GUID's to description strings.
document.querySelectorAll('script').forEach(script => {
  if (script.textContent.includes('APP_DATA') && !script.textContent.includes('STANDARDS_APP_DATA')) {
    console.log("Found APP_DATA");
    JSON.parse(
      script.textContent.slice(11)
    )['meta']['assessment_standards'].forEach(standard => {
        desc_dict[standard.guid] = standard.description
    })
  }
});


// The questions table contains the standards modals.
const questionsTable = document.querySelector('#questionsTable');

// This callback adds descriptions to the standards modals when they are added to the DOM.
const callback = (mutationList, observer) => {
  observer.disconnect();
  Object.keys(desc_dict).forEach(key => {
    let label =  document.querySelector(`#popover-label-${key}`);
    if(label){
      let span = label.querySelector('span');
      if(span.dataset.processed !== "true"){
        span.dataset.processed = "true";
        span.innerHTML = `<u>${span.innerText}</u> `;
        span.appendChild(document.createTextNode(desc_dict[key]));    
      };
    }
  });
  observer.observe(questionsTable, { childList: true, subtree: true });
}

// Mutation observer watches for the modals to open
const observer = new MutationObserver(callback);
observer.observe(questionsTable, { childList: true, subtree: true });

