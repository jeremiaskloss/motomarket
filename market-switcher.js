(() => {
  const actions = document.querySelector('.top-actions');
  if (!actions) return;
  const international = location.pathname.includes('/mercados/');
  const countries = [
    {id: 'ar', flag: '🇦🇷', es: 'Argentina · patentamientos', en: 'Argentina · registrations', zh: '阿根廷 · 新车登记'},
    {id: 'br-national', flag: '🇧🇷', es: 'Brasil · parque nacional', en: 'Brazil · national fleet', zh: '巴西 · 全国保有量'},
    {id: 'br', flag: '🇧🇷', es: 'Brasil · São Paulo', en: 'Brazil · São Paulo', zh: '巴西 · 圣保罗州'},
    {id: 'my', flag: '🇲🇾', es: 'Malasia · registros', en: 'Malaysia · registrations', zh: '马来西亚 · 登记量'},
    {id: 'mx', flag: '🇲🇽', es: 'México · parque', en: 'Mexico · registered fleet', zh: '墨西哥 · 保有量'},
    {id: 'ec', flag: '🇪🇨', es: 'Ecuador · matriculaciones', en: 'Ecuador · registrations', zh: '厄瓜多尔 · 注册量'}
  ];
  const labels = {es: 'Seleccionar mercado', en: 'Select market', zh: '选择市场'};
  const wrap = document.createElement('label');
  wrap.className = 'market-switcher';
  const select = document.createElement('select');
  wrap.append(select);
  const old = actions.querySelector('.market-tag');
  if (old) old.replaceWith(wrap); else actions.prepend(wrap);
  function sync() {
    const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : document.documentElement.lang.startsWith('es') ? 'es' : 'en';
    const active = international ? document.querySelector('.market-nav [data-market][aria-current="true"]')?.dataset.market : 'ar';
    const selected = countries.some(c => c.id === active) ? active : 'ar';
    select.setAttribute('aria-label', labels[lang]);
    select.replaceChildren(...countries.map(country => {
      const option = document.createElement('option');
      option.value = country.id;
      option.textContent = `${country.flag}  ${country[lang]}`;
      option.selected = country.id === selected;
      return option;
    }));
  }
  select.addEventListener('change', () => {
    const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : document.documentElement.lang.startsWith('es') ? 'es' : 'en';
    const destination = select.value === 'ar' ? (international ? '../' : './') : (international ? './' : 'mercados/');
    const url = new URL(destination, location.href);
    url.searchParams.set('lang', lang);
    if (select.value !== 'ar') url.searchParams.set('market', select.value);
    location.href = url.href;
  });
  new MutationObserver(sync).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  const navigation = document.querySelector('.market-nav');
  if (navigation) new MutationObserver(sync).observe(navigation, {subtree: true, attributes: true, attributeFilter: ['aria-current']});
  sync();
})();
