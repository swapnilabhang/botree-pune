export default function init() {
  // Server nasla mule "Post it" visitor cha email app ughadto. Backend/form service aala ki fakt ha handler badla.
  const form = document.querySelector('.pc-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('phone')}\n${d.get('email')}`;
    location.href = `mailto:care@botree.in?subject=${encodeURIComponent('Website enquiry from ' + d.get('name'))}&body=${encodeURIComponent(body)}`;
    form.querySelector('.pc-note').textContent = 'Your email app should open now. Press send there to reach us.';
  });
}
