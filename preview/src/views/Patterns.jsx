import { scenarios } from '../scenarios.mjs';
import { AnalyticsExample, CheckoutExample, AssistantExample } from './TaskExamples.jsx';
import { PageHeading } from './PageHeading.jsx';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert, App, Avatar, Badge, Button, Checkbox, Descriptions, Drawer, Empty,
  Form, Input, Modal, Radio, Segmented, Select, Space, Switch, Table, Tag, theme,
} from 'antd';
import {
  ArrowRightOutlined, BellOutlined, CalendarOutlined, CheckCircleOutlined,
  CustomerServiceOutlined, FileTextOutlined,
  HomeOutlined, PlusOutlined, SearchOutlined, SettingOutlined, UserOutlined,
} from '@ant-design/icons';
import { themeSource } from '../../../theme/create-theme.mjs';

function useSurfaceTokens(mode) {
  const { token } = theme.useToken();
  const accents = mode === 'light' ? themeSource.brand.productAccents.light : null;
  return {
    '--ds-example-bg': token.colorBgContainer,
    '--ds-example-subtle': token.colorFillAlter,
    '--ds-example-border': token.colorBorderSecondary,
    '--ds-example-text': token.colorText,
    '--ds-example-muted': token.colorTextSecondary,
    '--ds-example-primary': token.colorPrimary,
    '--ds-example-primary-bg': token.colorPrimaryBg,
    '--ds-product-cyan': accents?.cyan.ink ?? token.colorPrimary,
    '--ds-product-cyan-wash': accents?.cyan.wash ?? token.colorPrimaryBg,
    '--ds-product-lime': accents?.lime.ink ?? token.colorPrimary,
    '--ds-product-lime-wash': accents?.lime.wash ?? token.colorPrimaryBg,
    '--ds-example-radius': `${token.borderRadiusLG}px`,
  };
}

const initialContent = [
  { key: 'C-20261019-01', title: '10 月产品更新说明', category: '产品更新', status: 'published', owner: '周予', updated: '2026-10-19', views: 1280 },
  { key: 'C-20261018-02', title: '新成员入门指南', category: '使用指南', status: 'review', owner: '林禾', updated: '2026-10-18', views: 0 },
  { key: 'C-20261018-03', title: '让团队协作更清晰', category: '团队故事', status: 'published', owner: '陈可', updated: '2026-10-18', views: 936 },
  { key: 'C-20261017-04', title: '品牌素材使用规范', category: '品牌素材', status: 'draft', owner: '周予', updated: '2026-10-17', views: 0 },
  { key: 'C-20261016-05', title: '服务预约常见问题', category: '使用指南', status: 'published', owner: '沈言', updated: '2026-10-16', views: 684 },
  { key: 'C-20261015-06', title: '从想法到一次完整交付', category: '团队故事', status: 'draft', owner: '林禾', updated: '2026-10-15', views: 0 },
  { key: 'C-20261014-07', title: '工作空间权限说明', category: '使用指南', status: 'published', owner: '陈可', updated: '2026-10-14', views: 542 },
  { key: 'C-20261013-08', title: '移动端体验更新', category: '产品更新', status: 'review', owner: '沈言', updated: '2026-10-13', views: 0 },
];
const statusMeta = {
  published: { color: 'success', label: '已发布' },
  review: { color: 'processing', label: '待审核' },
  draft: { color: 'default', label: '草稿' },
  archived: { color: 'default', label: '已归档' },
};

function StoryCoverArt({ category }) {
  if (category === '影像') return <svg className="tw:absolute tw:inset-0 tw:h-full tw:w-full tw:opacity-[.88]" viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="118" y="42" width="186" height="140" rx="12" stroke="#8EE2B5" strokeOpacity=".78" strokeWidth="2" /><rect x="150" y="68" width="186" height="140" rx="12" fill="rgba(9,31,31,.24)" stroke="#35B9C4" strokeOpacity=".72" strokeWidth="2" /><circle cx="200" cy="118" r="23" stroke="#B8D64D" strokeWidth="2" /><path d="m166 180 44-44 30 29 25-24 36 39" stroke="#8EE2B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (category === '专题') return <svg className="tw:absolute tw:inset-0 tw:h-full tw:w-full tw:opacity-[.88]" viewBox="0 0 420 240" fill="none" aria-hidden="true"><circle cx="220" cy="118" r="72" stroke="#8EE2B5" strokeOpacity=".3" /><circle cx="220" cy="118" r="46" stroke="#35B9C4" strokeOpacity=".58" /><path d="M52 160h84l34-54h90l34 40h74" stroke="#B8D64D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="136" cy="160" r="5" fill="#8EE2B5" /><circle cx="260" cy="106" r="5" fill="#35B9C4" /><circle cx="328" cy="146" r="5" fill="#B8D64D" /></svg>;
  return <svg className="tw:absolute tw:inset-0 tw:h-full tw:w-full tw:opacity-[.9]" viewBox="0 0 420 240" fill="none" aria-hidden="true"><path d="M20 122h38c21 0 20-55 43-55s23 108 47 108 24-83 47-83 24 51 48 51 24-76 48-76 21 55 44 55h35" stroke="#8EE2B5" strokeWidth="2.5" strokeLinecap="round" /><path d="M20 145h66c18 0 19-27 37-27s20 47 39 47 22-37 42-37 24 26 42 26 25-50 45-50 21 31 42 31h49" stroke="#35B9C4" strokeOpacity=".62" strokeWidth="1.5" strokeLinecap="round" /><circle cx="101" cy="67" r="5" fill="#B8D64D" /><circle cx="290" cy="67" r="5" fill="#8EE2B5" /></svg>;
}

function EditorialPattern() {
  const { message } = App.useApp();
  const [category, setCategory] = useState('全部');
  const [saved, setSaved] = useState([]);
  const [reading, setReading] = useState(null);
  const topics = useRef(null);
  const stories = [
    { category: '声音', author: '逐科编辑部', title: '清晨的第一班车', description: '清晨五点半，站台上最先响起的是车门打开的提示音。', body: '我们把同一条线路的录音按站点排开。第一站是发动机的低鸣，第三站多了豆浆机的声音。到了第五站，学生和上班族的脚步声已经盖过了报站声。', length: '08 分钟', accent: 'cyan' },
    { category: '影像', author: '品牌观察', title: '让品牌故事进入日常', description: '一组短片，记录产品如何连接真实的人。', body: '从街角店铺的招牌到一张电子回执，同一种标志在不同距离下需要不同的留白。把镜头移到使用者的位置，才能判断标志是否足够清晰。', length: '04 分钟', accent: 'lime' },
    { category: '专题', author: '设计手记', title: '设计如何让复杂变得清楚', description: '从信息结构到界面细节，拆解一次完整的体验。', body: '在确认预约时，读者最想核对的是服务、日期和时段。把这三项放在提交按钮上方，修改时保持原有输入，完成后再给出日历入口。', length: '12 分钟', accent: 'green' },
  ];
  const filtered = category === '全部' ? stories : stories.filter(item => item.category === category);
  return <>
    <div className="ds-pattern-workspace tw:overflow-hidden tw:p-0 tw:[border:1px_solid_var(--ds-example-border)] tw:bg-[var(--ds-example-bg)] tw:rounded-[var(--ds-example-radius,12px)] tw:min-w-0">
      <section className="ds-editorial-hero tw:grid tw:[grid-template-columns:1.04fr_.96fr] tw:min-h-[390px] tw:overflow-hidden tw:text-white tw:[background:linear-gradient(118deg,#102923_0%,#123A35_56%,#104351_100%)] tw:at-most-1100:[grid-template-columns:1fr]">
        <div className="tw:flex tw:flex-col tw:justify-center tw:p-[44px_48px] tw:at-most-767:p-[32px_28px_24px] tw:at-most-480:p-6">
          <div className="tw:flex tw:items-center tw:gap-3 tw:text-[rgba(255,255,255,.7)] tw:[font-size:10px] tw:[letter-spacing:.13em] tw:font-semibold"><span className="tw:inline-flex tw:gap-[3px]" aria-hidden="true"><i className="tw:h-[3px] tw:w-4 tw:rounded-full tw:bg-[#42A136]" /><i className="tw:h-[3px] tw:w-4 tw:rounded-full tw:bg-[#B1C640]" /><i className="tw:h-[3px] tw:w-4 tw:rounded-full tw:bg-[#17A4BD]" /></span>whzhuke / FIELD NOTES <span className="tw:ml-auto tw:tabular-nums">01 — 03</span></div>
          <span className="tw:mt-12 tw:text-[#8DE6B9] tw:[font-size:11px] tw:[letter-spacing:.12em] tw:at-most-1100:mt-8">内容发现 · 编辑精选</span>
          <h2 className="tw:max-w-[16ch] tw:m-[12px_0_14px] tw:[font-size:clamp(32px,4vw,52px)] tw:leading-[1.12] tw:[letter-spacing:-.045em] tw:font-semibold">城市声音档案<br />清晨的第一班车</h2>
          <p className="tw:max-w-[48ch] tw:m-0 tw:text-[rgba(255,255,255,.74)] tw:[font-size:14px] tw:leading-[1.85]">从车门提示音到沿街的早餐摊，跟随一段清晨录音，听见城市苏醒的过程。</p>
          <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-3 tw:mt-8"><Button size="large" className="tw:min-h-11" icon={<FileTextOutlined aria-hidden="true" />} onClick={() => setReading(stories[0])}>阅读本期</Button><Button size="large" type="text" className="tw:min-h-11 tw:text-white! tw:[&:hover]:bg-[rgba(255,255,255,.1)]!" onClick={() => { topics.current?.scrollIntoView(); topics.current?.focus({ preventScroll: true }); }}>浏览专题 <ArrowRightOutlined /></Button></div>
          <div className="tw:flex tw:flex-wrap tw:gap-x-6 tw:gap-y-2 tw:mt-9 tw:pt-5 tw:[border-top:1px_solid_rgba(255,255,255,.16)] tw:text-[rgba(255,255,255,.66)] tw:[font-size:11px]"><span>每周更新</span><span>声音 · 影像 · 专题</span><span>适配 Web 与移动端</span></div>
        </div>
        <figure className="tw:relative tw:m-0 tw:min-h-[390px] tw:overflow-hidden tw:bg-[#0C2928] tw:at-most-1100:min-h-[280px]">
          <img className="tw:absolute tw:inset-0 tw:h-full tw:w-full tw:object-cover tw:opacity-[.94]" src="./dist/graphics/cohesion-signal.svg" alt="以逐科青绿品牌色绘制的声音信号图形" />
          <figcaption className="tw:absolute tw:inset-x-0 tw:bottom-0 tw:flex tw:items-end tw:justify-between tw:gap-4 tw:p-6 tw:text-[10px] tw:text-[rgba(255,255,255,.68)] tw:[letter-spacing:.08em] tw:[background:linear-gradient(transparent,rgba(4,20,20,.78))]"><span>FIELD NOTES / SIGNAL STUDY</span><span>whzhuke · 2026</span></figcaption>
        </figure>
      </section>
      <section ref={topics} tabIndex={-1} className="tw:p-[32px_36px_36px] tw:at-most-700:p-5">
        <div className="tw:flex tw:items-end tw:justify-between tw:gap-5 tw:mb-6 tw:at-most-700:items-start tw:at-most-700:flex-col"><div><span className="tw:text-[var(--ds-product-cyan)] tw:[font-size:10px] tw:[letter-spacing:.12em] tw:font-semibold">CURATED / 03 STORIES</span><h3 className="tw:m-[8px_0_5px] tw:[font-size:21px] tw:font-semibold">本周精选</h3><p className="tw:m-0 tw:text-[var(--ds-example-muted)] tw:[font-size:13px]">本周从声音、影像和产品设计中各选一篇。</p></div><Segmented className="tw:[&_.ant-segmented-item-label]:min-h-11 tw:[&_.ant-segmented-item-label]:inline-flex tw:[&_.ant-segmented-item-label]:items-center" aria-label="筛选内容类别" value={category} onChange={setCategory} options={['全部', '声音', '影像', '专题']} /></div>
        <div className="tw:grid tw:[grid-template-columns:minmax(0,1.16fr)_minmax(280px,.84fr)] tw:[grid-template-rows:repeat(2,minmax(0,1fr))] tw:gap-4 tw:at-most-900:[grid-template-columns:1fr] tw:at-most-900:[grid-template-rows:auto] tw:at-most-500:[grid-template-columns:1fr]">{filtered.map((item, index) => {
          const featured = index === 0 && filtered.length > 1;
          const singleStory = filtered.length === 1;
          const coverTone = item.accent === 'cyan' ? 'tw:[background:radial-gradient(ellipse_at_80%_15%,rgba(23,164,189,.46),transparent_42%),linear-gradient(135deg,#0F3C42,#102C36)]' : item.accent === 'lime' ? 'tw:[background:radial-gradient(ellipse_at_78%_20%,rgba(177,198,64,.46),transparent_42%),linear-gradient(135deg,#1D362A,#0D2830)]' : 'tw:[background:radial-gradient(ellipse_at_80%_15%,rgba(66,161,54,.46),transparent_42%),linear-gradient(135deg,#18372E,#12272D)]';
          return <article className={`tw:min-w-0 tw:overflow-hidden tw:rounded-[14px] tw:[border:1px_solid_var(--ds-example-border)] tw:bg-[var(--ds-example-bg)] ${featured ? 'tw:row-span-2 tw:at-most-900:row-span-1' : ''} ${singleStory ? 'tw:col-span-full' : ''} ${!featured && !singleStory ? 'tw:grid tw:[grid-template-columns:142px_minmax(0,1fr)] tw:at-most-500:[grid-template-columns:1fr]' : ''}`} key={item.title}>
            <div className={`ds-story-cover tw:relative tw:flex tw:min-h-[160px] tw:items-end tw:overflow-hidden tw:p-5 ${featured ? 'tw:min-h-[320px]' : singleStory ? 'tw:min-h-[220px]' : 'tw:min-h-0 tw:p-0 tw:items-center tw:at-most-500:min-h-[145px] tw:at-most-500:p-5 tw:at-most-500:items-end'} ${coverTone}`}>
              <StoryCoverArt category={item.category} />
              <span className="tw:absolute tw:inset-x-0 tw:bottom-0 tw:h-1/2 tw:[background:linear-gradient(transparent,rgba(4,20,20,.64))]" aria-hidden="true" />
              <span className="tw:relative tw:z-10 tw:inline-flex tw:rounded-full tw:bg-[rgba(5,24,25,.58)] tw:px-3 tw:py-[6px] tw:text-white tw:[font-size:10px]">{item.category} · {item.length}</span>
            </div>
            <div className={`${featured || singleStory ? 'tw:p-6' : 'tw:flex tw:flex-col tw:justify-center tw:p-4'}`}><div className="tw:flex tw:items-center tw:justify-between tw:gap-2"><span className="tw:text-[var(--ds-example-muted)] tw:[font-size:10px]">{item.author}</span><Button type="text" size="small" className="tw:min-h-11" aria-pressed={saved.includes(item.title)} aria-label={saved.includes(item.title) ? '取消收藏精选内容' : '收藏精选内容'} onClick={() => { setSaved(current => current.includes(item.title) ? current.filter(value => value !== item.title) : [...current, item.title]); message.success(saved.includes(item.title) ? '已取消收藏' : '已加入收藏'); }}>{saved.includes(item.title) ? '已收藏' : '收藏'}</Button></div><h4 className={`tw:m-[10px_0_7px] tw:leading-[1.45] tw:font-semibold ${featured || singleStory ? 'tw:[font-size:22px]' : 'tw:[font-size:15px]'}`}>{item.title}</h4><p className="tw:min-h-[42px] tw:m-0 tw:text-[var(--ds-example-muted)] tw:[font-size:12px] tw:leading-[1.75]">{item.description}</p><Button type="link" className="tw:min-h-11 tw:mt-3! tw:px-0!" onClick={() => setReading(item)}>阅读内容 <ArrowRightOutlined /></Button></div>
          </article>;
        })}</div>
        <p className="tw:m-[18px_0_0] tw:text-[var(--ds-example-muted)] tw:[font-size:11px]">内容、图像与作者信息均为演示素材；产品接入时使用真实授权素材并补齐来源信息。</p>
      </section>
    </div>
    <Drawer title="专题节选 · 演示内容" open={!!reading} onClose={() => setReading(null)}>
      {reading && <article className="tw:leading-8 tw:text-base">
        <h2 className="tw:text-2xl tw:mb-3">{reading.title}</h2>
        <p className="tw:text-sm tw:text-[var(--ds-muted)]">{reading.author}</p>
        <p>{reading.description}</p><p>{reading.body}</p>
      </article>}
    </Drawer>
    <div className="ds-pattern-caption tw:flex tw:gap-6 tw:flex-wrap tw:items-start tw:m-[18px_0_0] tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:leading-[1.8] tw:[&_strong]:font-medium tw:[&_strong]:text-[var(--ds-example-text)] tw:at-most-700:gap-2 tw:at-most-700:flex-col"><span><strong>适用于</strong> 内容平台、媒体产品、创作者社区与品牌专题。</span><span><strong>组合规则</strong> 用编辑节奏组织封面、分类、作者和主路径；色块只表达内容氛围，不承担操作状态。</span></div>
  </>;
}

function ContentPattern() {
  const { message, modal } = App.useApp();
  const [rows, setRows] = useState(initialContent);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const [detailKey, setDetailKey] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createForm] = Form.useForm();
  const timer = useRef();
  const detailTrigger = useRef(null);
  const detailWasOpen = useRef(false);
  useEffect(() => {
    const closed = detailWasOpen.current && !detailKey;
    detailWasOpen.current = !!detailKey;
    if (!closed) return undefined;
    const frame = requestAnimationFrame(() => { if (detailTrigger.current?.isConnected) detailTrigger.current.focus({ preventScroll: true }); });
    return () => cancelAnimationFrame(frame);
  }, [detailKey]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const filtered = useMemo(() => rows.filter(row => (status === 'all' || row.status === status) && `${row.title} ${row.category} ${row.owner}`.toLowerCase().includes(query.trim().toLowerCase())), [rows, query, status]);
  const detail = rows.find(row => row.key === detailKey);
  const openDetails = (key, event) => { detailTrigger.current = event.currentTarget; setDetailKey(key); };
  const reset = () => { setQuery(''); setStatus('all'); setPage(1); setSelected([]); };
  const archive = () => modal.confirm({
    title: `归档选中的 ${selected.length} 项演示内容？`,
    content: '内容将进入已归档状态。此操作只改变当前页面中的演示数据。',
    okText: '归档内容', cancelText: '取消',
    onOk: () => {
      setRows(old => old.map(row => selected.includes(row.key) ? { ...row, status: 'archived' } : row));
      setSelected([]);
      setPage(1);
      message.success('选中的演示内容已归档');
    },
  });
  const createContent = values => {
    setCreating(true);
    timer.current = setTimeout(() => {
      const newRow = { key: `C-DEMO-${Date.now()}`, title: values.title.trim(), category: values.category, status: 'draft', owner: '周予', updated: '2026-10-19', views: 0 };
      setRows(old => [newRow, ...old]);
      reset();
      setCreating(false);
      setCreateOpen(false);
      createForm.resetFields();
      message.success('演示草稿已创建');
    }, 800);
  };
  const columns = [
    { title: '内容', dataIndex: 'title', width: 300, render: (_, row) => <button className="ds-content-title-button tw:border-0 tw:[background:none] tw:p-0 tw:text-left tw:[font:inherit] tw:text-inherit tw:cursor-pointer tw:flex tw:items-center tw:gap-3 tw:[&:hover]:text-[var(--ds-example-primary)] tw:[&:focus-visible]:[outline:2px_solid_var(--ds-example-primary)] tw:[&:focus-visible]:[outline-offset:4px] tw:[&:focus-visible]:rounded-[2px]" onClick={event => openDetails(row.key, event)}><span className="ds-content-file-icon tw:grid tw:[place-items:center] tw:shrink-0 tw:w-[34px] tw:h-10 tw:rounded-[6px] tw:bg-[var(--ds-example-subtle)] tw:text-[var(--ds-example-muted)] tw:[font-size:17px]"><FileTextOutlined /></span><span className="ds-content-title-copy tw:flex tw:flex-col tw:gap-1 tw:[&_strong]:font-medium tw:[&_small]:[font-size:12px] tw:[&_small]:text-[var(--ds-example-muted)] tw:[&_small]:font-normal"><strong>{row.title}</strong><small>{row.category}</small></span></button> },
    { title: '状态', dataIndex: 'status', width: 110, render: value => <Badge status={statusMeta[value].color} text={statusMeta[value].label} /> },
    { title: '负责人', dataIndex: 'owner', width: 110, render: value => <Space size={8}><Avatar size={24}>{value.slice(0, 1)}</Avatar><span>{value}</span></Space> },
    { title: '浏览量', dataIndex: 'views', width: 95, align: 'right', sorter: (a, b) => a.views - b.views, render: value => <span className="tw:tabular-nums">{value ? value.toLocaleString('zh-CN') : '—'}</span> },
    { title: '更新时间', dataIndex: 'updated', width: 128, sorter: (a, b) => a.updated.localeCompare(b.updated) },
    { title: '操作', key: 'operation', width: 70, render: (_, row) => <Button type="link" size="small" onClick={event => openDetails(row.key, event)}>详情</Button> },
  ];
  return <>
    <div className="ds-pattern-workspace tw:p-7 tw:[border:1px_solid_var(--ds-example-border)] tw:bg-[var(--ds-example-bg)] tw:rounded-[var(--ds-example-radius,12px)] tw:min-w-0 tw:min-[1500px]:p-8 tw:at-most-700:p-5">
      <header className="ds-pattern-intro tw:flex tw:justify-between tw:items-start tw:gap-6 tw:mb-6 tw:[&_h2]:[font-size:23px] tw:[&_h2]:leading-[1.4] tw:[&_h2]:[letter-spacing:-.02em] tw:[&_h2]:m-[0_0_8px] tw:[&_h2]:font-semibold tw:[&_p]:m-0 tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:leading-[1.75] tw:[&_p]:max-w-[62ch] tw:at-most-700:flex-col tw:at-most-700:gap-[18px]"><div><h2>内容管理</h2><p>组织团队内容，从草稿到发布保持清晰。</p></div><Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateOpen(true)}>新建内容</Button></header>
      <div className="ds-filter-bar tw:flex tw:items-center tw:gap-3 tw:m-[24px_0_18px] tw:flex-wrap tw:at-most-700:[&>.ant-btn]:shrink-0">
        <Input className="ds-content-search tw:w-[280px] tw:max-w-full tw:at-most-700:w-full" aria-label="搜索内容、分类或负责人" placeholder="搜索内容、分类或负责人" prefix={<SearchOutlined />} allowClear value={query} onChange={e => { setQuery(e.target.value); setPage(1); setSelected([]); }} />
        <Select className="ds-status-filter tw:w-36 tw:at-most-700:[flex:1]" aria-label="筛选内容状态" value={status} onChange={value => { setStatus(value); setPage(1); setSelected([]); }} options={[{ value: 'all', label: '全部状态' }, ...Object.entries(statusMeta).map(([value, meta]) => ({ value, label: meta.label }))]} />
        {(query || status !== 'all') && <Button type="text" onClick={reset}>重置筛选</Button>}
      </div>
      <div className="ds-content-meta tw:flex tw:justify-between tw:items-center tw:gap-4 tw:m-[0_0_14px] tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:min-h-8 tw:flex-wrap"><span aria-live="polite">{selected.length ? `已选择 ${selected.length} 项` : `共 ${filtered.length} 项内容 · 演示数据`}</span>{selected.length > 0 && <Space><Button size="small" onClick={() => setSelected([])}>取消选择</Button><Button size="small" onClick={archive}>归档选中项</Button></Space>}</div>
      <Table columns={columns} dataSource={filtered} size="middle" scroll={{ x: 820 }} rowSelection={{ selectedRowKeys: selected, onChange: setSelected }} pagination={{ current: page, pageSize: 5, total: filtered.length, showSizeChanger: false, showTotal: total => `共 ${total} 项`, onChange: setPage, hideOnSinglePage: false }} locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="没有符合条件的内容"><Button onClick={reset}>重置筛选</Button></Empty> }} />
    </div>
    <div className="ds-pattern-caption tw:flex tw:gap-6 tw:flex-wrap tw:items-start tw:m-[18px_0_0] tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:leading-[1.8] tw:[&_strong]:font-medium tw:[&_strong]:text-[var(--ds-example-text)] tw:at-most-700:gap-2 tw:at-most-700:flex-col"><span><strong>适用于</strong> 内容管理、资料库、工具任务列表。</span><span><strong>组合规则</strong> 筛选在列表上方，详情在抽屉中查看，批量操作随选择出现。</span></div>
    <Drawer title="内容详情" size="min(480px, 100vw)" open={!!detail} onClose={() => setDetailKey(null)} afterOpenChange={open => { if (!open) requestAnimationFrame(() => { if (detailTrigger.current?.isConnected) detailTrigger.current.focus({ preventScroll: true }); }); }} destroyOnHidden footer={detail && <Space><Button onClick={() => setDetailKey(null)}>关闭</Button>{detail.status !== 'published' && detail.status !== 'archived' && <Button type="primary" onClick={() => { setRows(old => old.map(row => row.key === detail.key ? { ...row, status: 'published' } : row)); message.success('演示内容已发布'); }}>发布内容</Button>}</Space>}>
      {detail && <><Tag color={statusMeta[detail.status].color}>{statusMeta[detail.status].label}</Tag><h2 className="ds-drawer-title tw:[font-size:24px] tw:leading-[1.45] tw:[letter-spacing:-.02em] tw:m-[20px_0_12px]">{detail.title}</h2><p className="ds-muted tw:[font-size:13px] tw:leading-[1.7] tw:text-[var(--ds-muted)]">这是一条演示内容。详情与列表共享同一份状态，发布操作会同步反映在列表中。</p><Descriptions column={1} size="small" className="tw:mt-7" items={[{ key: 'category', label: '内容分类', children: detail.category }, { key: 'owner', label: '负责人', children: detail.owner }, { key: 'updated', label: '更新时间', children: detail.updated }, { key: 'views', label: '浏览量', children: detail.views.toLocaleString('zh-CN') }, { key: 'id', label: '内容编号', children: detail.key }]} /><Alert type="info" title="仅用于交互演示" description="修改保存在当前页面内，刷新后恢复演示数据。" showIcon className="tw:mt-7" /></>}
    </Drawer>
    <Modal title="新建内容" open={createOpen} onCancel={() => { if (!creating) setCreateOpen(false); }} okText="创建草稿" cancelText="取消" confirmLoading={creating} onOk={() => createForm.submit()} destroyOnHidden>
      <p className="ds-muted tw:[font-size:13px] tw:leading-[1.7] tw:text-[var(--ds-muted)] tw:mb-6">先创建草稿，再完善内容。以下信息仅用于当前演示。</p>
      <Form form={createForm} layout="vertical" onFinish={createContent} initialValues={{ category: '产品更新' }} preserve={false} disabled={creating}>
        <Form.Item name="title" label="内容标题" rules={[{ required: true, whitespace: true, message: '请填写内容标题' }, { min: 2, max: 40, message: '标题长度需为 2–40 个字符' }]}><Input placeholder="例如：11 月产品更新说明" maxLength={40} showCount /></Form.Item>
        <Form.Item name="category" label="内容分类" rules={[{ required: true, message: '请选择内容分类' }]}><Select options={['产品更新', '使用指南', '品牌素材', '团队故事'].map(value => ({ value, label: value }))} /></Form.Item>
      </Form>
    </Modal>
  </>;
}

const initialSettings = {
  name: '周予', email: 'member@whzhuke.example', role: '产品设计师',
  bio: '让每一次协作更清楚，让每一个产品更好用。', language: 'zh-CN',
  timezone: 'Asia/Shanghai', comments: true, digest: false, visibility: 'team',
};

function SettingsPattern() {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const submit = () => {
    setSaving(true);
    timer.current = setTimeout(() => {
      setSaving(false);
      setDirty(false);
      setSaved(true);
      message.success('演示资料与偏好已保存');
    }, 900);
  };
  return <>
    <div className="ds-pattern-workspace tw:p-7 tw:[border:1px_solid_var(--ds-example-border)] tw:bg-[var(--ds-example-bg)] tw:rounded-[var(--ds-example-radius,12px)] tw:min-w-0 tw:min-[1500px]:p-8 tw:at-most-700:p-5">
      <header className="ds-pattern-intro tw:flex tw:justify-between tw:items-start tw:gap-6 tw:mb-6 tw:[&_h2]:[font-size:23px] tw:[&_h2]:leading-[1.4] tw:[&_h2]:[letter-spacing:-.02em] tw:[&_h2]:m-[0_0_8px] tw:[&_h2]:font-semibold tw:[&_p]:m-0 tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:leading-[1.75] tw:[&_p]:max-w-[62ch] tw:at-most-700:flex-col tw:at-most-700:gap-[18px]"><div><h2>资料与偏好</h2><p>把个人资料、区域设置与通知偏好放在可预测的位置。</p></div><Tag>演示表单</Tag></header>
      <div className="ds-settings-layout tw:grid tw:[grid-template-columns:220px_minmax(0,680px)] tw:gap-10 tw:p-[8px_0] tw:at-most-1000:[grid-template-columns:170px_minmax(0,1fr)] tw:at-most-1000:gap-7 tw:at-most-700:[grid-template-columns:1fr] tw:at-most-700:gap-7">
        <aside className="ds-settings-summary tw:[border-right:1px_solid_var(--ds-example-border)] tw:pr-7 tw:flex tw:items-start tw:flex-col tw:gap-4 tw:[&_h3]:[font-size:16px] tw:[&_h3]:m-0 tw:[&_h3]:font-semibold tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:[font-size:13px] tw:[&_p]:leading-[1.8] tw:[&_p]:m-0 tw:at-most-700:[border-right:0] tw:at-most-700:[border-bottom:1px_solid_var(--ds-example-border)] tw:at-most-700:p-[0_0_24px] tw:at-most-700:gap-3 tw:at-most-700:[&_p]:max-w-[52ch]"><Avatar size={64}>周</Avatar><div><h3>个人工作资料</h3><p>团队成员会看到你的名称、职位和简介。</p></div><p>表单保存前进行校验。示例中的所有修改只保留在当前页面中。</p></aside>
        <Form noValidate form={form} className="ds-settings-form tw:[&_h3]:[font-size:16px] tw:[&_h3]:font-semibold tw:[&_h3]:leading-[1.6] tw:[&_h3]:m-[0_0_20px] tw:[&_h3:not(:first-child)]:pt-7 tw:[&_h3:not(:first-child)]:[border-top:1px_solid_var(--ds-example-border)] tw:[&_h3:not(:first-child)]:mt-[30px]" layout="vertical" initialValues={initialSettings} onFinish={submit} onValuesChange={() => { setDirty(true); setSaved(false); }} scrollToFirstError={{ focus: true }} disabled={saving}>
          <h3>基本资料</h3>
          <div className="ds-form-grid tw:grid tw:[grid-template-columns:repeat(2,minmax(0,1fr))] tw:gap-[0_28px] tw:min-w-0 tw:at-most-700:[grid-template-columns:1fr] tw:at-most-700:gap-0"><Form.Item name="name" label="显示名称" rules={[{ required: true, whitespace: true, message: '请填写显示名称' }, { min: 2, max: 20, message: '请输入 2–20 个字符' }]}><Input autoComplete="name" maxLength={20} placeholder="填写你的名称" /></Form.Item><Form.Item name="role" label="职位" rules={[{ max: 30, message: '职位不能超过 30 个字符' }]}><Input placeholder="例如：产品设计师" maxLength={30} /></Form.Item></div>
          <Form.Item name="email" label="联系邮箱" extra="用于接收与你的账号和工作相关的通知。" rules={[{ required: true, message: '请填写联系邮箱' }, { type: 'email', message: '请填写完整有效的邮箱地址' }]}><Input type="email" autoComplete="email" placeholder="name@example.com" /></Form.Item>
          <Form.Item name="bio" label="个人简介" rules={[{ max: 120, message: '个人简介不能超过 120 个字符' }]}><Input.TextArea autoSize={{ minRows: 3, maxRows: 5 }} maxLength={120} showCount placeholder="向团队简单介绍你自己" /></Form.Item>
          <h3>区域与可见性</h3>
          <div className="ds-form-grid tw:grid tw:[grid-template-columns:repeat(2,minmax(0,1fr))] tw:gap-[0_28px] tw:min-w-0 tw:at-most-700:[grid-template-columns:1fr] tw:at-most-700:gap-0"><Form.Item label="语言" name="language"><Select options={[{ value: 'zh-CN', label: '简体中文' }, { value: 'en-US', label: 'English' }]} /></Form.Item><Form.Item label="时区" name="timezone"><Select options={[{ value: 'Asia/Shanghai', label: '中国标准时间 UTC+8' }, { value: 'Asia/Tokyo', label: '日本标准时间 UTC+9' }, { value: 'UTC', label: '协调世界时 UTC' }]} /></Form.Item></div>
          <Form.Item name="visibility" label="资料可见范围"><Radio.Group options={[{ value: 'team', label: '团队成员' }, { value: 'private', label: '仅自己' }]} /></Form.Item>
          <h3>通知偏好</h3>
          <div className="ds-preference-row tw:flex tw:items-center tw:justify-between tw:gap-6 tw:mb-6 tw:[&_strong]:font-medium tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:[font-size:13px] tw:[&_p]:m-[4px_0_0] tw:[&_p]:leading-[1.7]"><div><strong>评论与提及</strong><p>有人回复你或在内容中提到你时接收通知。</p></div><Form.Item name="comments" valuePropName="checked" noStyle><Switch aria-label="评论与提及通知" /></Form.Item></div>
          <div className="ds-preference-row tw:flex tw:items-center tw:justify-between tw:gap-6 tw:mb-6 tw:[&_strong]:font-medium tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:[font-size:13px] tw:[&_p]:m-[4px_0_0] tw:[&_p]:leading-[1.7]"><div><strong>每周工作摘要</strong><p>每周一汇总团队内容和待办事项。</p></div><Form.Item name="digest" valuePropName="checked" noStyle><Switch aria-label="每周工作摘要" /></Form.Item></div>
          <div className="ds-form-actions tw:flex tw:gap-3 tw:items-center tw:flex-wrap tw:pt-5 tw:mt-7 tw:[border-top:1px_solid_var(--ds-example-border)]"><Button type="primary" htmlType="submit" loading={saving}>保存更改</Button><Button onClick={() => { form.resetFields(); setDirty(false); setSaved(false); }}>恢复示例</Button><span className="ds-save-state tw:[font-size:13px] tw:text-[var(--ds-example-muted)] tw:ml-auto tw:at-most-700:w-full tw:at-most-700:ml-0" aria-live="polite">{saving ? '正在保存…' : dirty ? '有未保存的更改' : saved ? '全部更改已保存' : '示例资料已加载'}</span></div>
        </Form>
      </div>
    </div>
    <div className="ds-pattern-caption tw:flex tw:gap-6 tw:flex-wrap tw:items-start tw:m-[18px_0_0] tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:leading-[1.8] tw:[&_strong]:font-medium tw:[&_strong]:text-[var(--ds-example-text)] tw:at-most-700:gap-2 tw:at-most-700:flex-col"><span><strong>适用于</strong> 账号设置、团队设置、工具偏好。</span><span><strong>组合规则</strong> 内容分组对应用户理解，错误在字段附近，保存结果即时可见。</span></div>
  </>;
}

function MobilePattern() {
  const { message } = App.useApp();
  const [active, setActive] = useState('home');
  const [slot, setSlot] = useState('14:00');
  const [agreed, setAgreed] = useState(true);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [search, setSearch] = useState('');
  const [notifications, setNotifications] = useState(true);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const services = [
    { title: '内容发现与创作', description: '从灵感到发布，找到适合自己的方式', icon: <FileTextOutlined />, accent: 'cyan' },
    { title: '产品使用咨询', description: '预约一次产品体验与服务咨询', icon: <CustomerServiceOutlined />, accent: 'lime' },
  ].filter(item => `${item.title}${item.description}`.includes(search.trim()));
  const reserve = () => {
    setBooking(true);
    timer.current = setTimeout(() => { setBooking(false); setBooked(true); message.success(`已预约今天 ${slot} 的演示咨询`); }, 900);
  };
  return <>
    <div className="ds-pattern-workspace tw:p-7 tw:[border:1px_solid_var(--ds-example-border)] tw:bg-[var(--ds-example-bg)] tw:rounded-[var(--ds-example-radius,12px)] tw:min-w-0 tw:min-[1500px]:p-8 tw:at-most-700:p-5"><header className="ds-pattern-intro tw:flex tw:justify-between tw:items-start tw:gap-6 tw:mb-6 tw:[&_h2]:[font-size:23px] tw:[&_h2]:leading-[1.4] tw:[&_h2]:[letter-spacing:-.02em] tw:[&_h2]:m-[0_0_8px] tw:[&_h2]:font-semibold tw:[&_p]:m-0 tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:leading-[1.75] tw:[&_p]:max-w-[62ch] tw:at-most-700:flex-col tw:at-most-700:gap-[18px]"><div><h2>移动服务</h2><p>将桌面的秩序延续到触控界面，保留明确的下一步。</p></div><Tag>响应式 Web 演示</Tag></header>
      <div className="ds-mobile-stage tw:grid tw:[grid-template-columns:minmax(300px,390px)_minmax(240px,1fr)] tw:gap-14 tw:items-center tw:p-[8px_20px] tw:at-most-1000:gap-7 tw:at-most-1000:px-0 tw:at-most-700:[grid-template-columns:1fr] tw:at-most-700:gap-8 tw:at-most-700:justify-items-center">
        <div className="ds-mobile-surface tw:w-full tw:max-w-[390px] tw:p-6 tw:bg-[var(--ds-example-bg)] tw:[border:1px_solid_var(--ds-example-border)] tw:rounded-[24px] tw:[box-shadow:0_14px_40px_rgba(0,0,0,.04)] tw:at-most-700:p-5">
          <header className="ds-mobile-header tw:flex tw:justify-between tw:items-center tw:mb-7 tw:[&_strong]:[font-size:18px] tw:[&_strong]:font-semibold"><strong>逐科服务</strong><Badge dot><Button size="large" type="text" icon={<BellOutlined />} aria-label="查看服务通知" onClick={() => message.info('你有一条演示服务通知')} /></Badge></header>
          {active === 'home' && <><section className="ds-mobile-feature tw:relative tw:isolate tw:mb-5 tw:min-h-[160px] tw:overflow-hidden tw:rounded-[16px] tw:p-5 tw:[border:1px_solid_color-mix(in_srgb,var(--ds-product-cyan)_20%,var(--ds-example-border))] tw:[background:radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--ds-product-cyan)_20%,transparent),transparent_45%),radial-gradient(ellipse_at_78%_110%,color-mix(in_srgb,var(--ds-product-lime)_24%,transparent),transparent_50%),var(--ds-example-subtle)]"><div className="tw:relative tw:z-1 tw:max-w-[245px]"><span className="tw:inline-flex tw:items-center tw:gap-2 tw:text-[var(--ds-product-cyan)] tw:[font-size:10px] tw:[letter-spacing:.12em] tw:font-semibold"><i className="tw:size-[6px] tw:rounded-full tw:bg-[var(--ds-product-cyan)]" aria-hidden="true" />whzhuke / MEDIA</span><h2 className="ds-mobile-heading tw:[font-size:24px] tw:[letter-spacing:-.035em] tw:leading-[1.32] tw:m-[12px_0_7px] tw:[font-weight:650]">让好内容，<br />随时抵达。</h2><p className="tw:m-0 tw:text-[var(--ds-example-muted)] tw:[font-size:12px] tw:leading-[1.6]">专题 · 视频 · 服务</p></div><div className="tw:absolute tw:right-5 tw:bottom-5 tw:flex tw:h-[72px] tw:items-end tw:gap-[4px]" aria-hidden="true">{['tw:h-[18px]', 'tw:h-[33px]', 'tw:h-[24px]', 'tw:h-[51px]', 'tw:h-[39px]', 'tw:h-[67px]', 'tw:h-[45px]', 'tw:h-[28px]', 'tw:h-[56px]'].map((height, index) => <span key={index} className={`tw:w-[4px] tw:rounded-full tw:[background:linear-gradient(to_top,var(--ds-product-lime),var(--ds-product-cyan))] tw:opacity-60 ${height}`} />)}</div></section><p className="ds-mobile-intro tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:leading-[1.7] tw:m-[0_0_18px]">发现新内容、查找使用帮助，或预约一次产品咨询。</p><Input size="large" placeholder="搜索内容与服务" aria-label="搜索内容与服务" prefix={<SearchOutlined />} allowClear value={search} onChange={e => setSearch(e.target.value)} /><div className="ds-service-list tw:m-[24px_0] tw:flex tw:flex-col tw:gap-0">{services.length ? services.map(item => <div className="ds-service-item tw:flex tw:items-center tw:gap-[14px] tw:p-[17px_0] tw:[border-bottom:1px_solid_var(--ds-example-border)] tw:[&>div]:[flex:1] tw:[&>div]:min-w-0 tw:[&_strong]:[font-size:14px] tw:[&_strong]:font-medium tw:[&_strong]:leading-[1.6] tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:[font-size:12px] tw:[&_p]:leading-[1.6] tw:[&_p]:m-[3px_0_0]" key={item.title}><span className={`ds-service-icon tw:[place-items:center] tw:shrink-0 tw:flex tw:items-center tw:justify-center tw:size-[50px] tw:rounded-[12px] tw:[font-size:24px] ${item.accent === 'cyan' ? 'tw:bg-[var(--ds-product-cyan-wash)] tw:text-[var(--ds-product-cyan)]' : 'tw:bg-[var(--ds-product-lime-wash)] tw:text-[var(--ds-product-lime)]'}`}>{item.icon}</span><div><strong>{item.title}</strong><p>{item.description}</p></div><Button type="text" size="large" icon={<ArrowRightOutlined />} aria-label={`查看${item.title}`} onClick={() => message.info(`「${item.title}」是演示服务入口`)} /></div>) : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="没有找到相关服务"><Button onClick={() => setSearch('')}>清除搜索</Button></Empty>}</div><div className="ds-mobile-booking tw:p-[18px_0_0] tw:flex tw:flex-col tw:gap-[14px] tw:[&_h3]:[font-size:15px] tw:[&_h3]:m-0 tw:[&_h3]:font-semibold"><h3>预约产品咨询</h3>{booked ? <Alert type="success" showIcon title="预约已确认" description={`今天 ${slot} · 线上产品咨询（演示）`} action={<Button size="small" onClick={() => setBooked(false)}>重新选择</Button>} /> : <><span className="ds-inline-note tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:leading-[1.7]">今天可预约时段 · 约 30 分钟</span><Radio.Group value={slot} disabled={booking} size="large" onChange={e => setSlot(e.target.value)} optionType="button" options={['14:00', '15:00', '16:30']} buttonStyle="solid" /><Checkbox className="ds-mobile-consent tw:min-h-11 tw:items-center" checked={agreed} disabled={booking} onChange={e => setAgreed(e.target.checked)}>同意使用演示联系信息预约</Checkbox><Button type="primary" size="large" block disabled={!agreed} loading={booking} onClick={reserve}>确认预约</Button></>}</div></>}
          {active === 'bookings' && <div className="ds-mobile-placeholder tw:flex tw:flex-col tw:gap-[18px] tw:min-h-[375px] tw:pt-2"><h2 className="ds-mobile-heading tw:[font-size:25px] tw:[letter-spacing:-.025em] tw:leading-[1.4] tw:m-[0_0_8px] tw:[font-weight:650]">我的预约</h2>{booked ? <><Alert type="success" showIcon title="产品咨询" description={`今天 ${slot} · 线上进行（演示）`} /><Button size="large" onClick={() => { setBooked(false); message.success('演示预约已取消'); }}>取消预约</Button></> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="当前没有预约"><Button type="primary" size="large" onClick={() => setActive('home')}>预约一次咨询</Button></Empty>}</div>}
          {active === 'account' && <div className="ds-mobile-placeholder tw:flex tw:flex-col tw:gap-[18px] tw:min-h-[375px] tw:pt-2"><div className="ds-loaded-example tw:[&_strong]:font-semibold tw:flex tw:items-start tw:gap-[14px] tw:p-[12px_0] tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:m-[6px_0_0] tw:[&_p]:[font-size:13px] tw:[&_p]:leading-[1.7]"><Avatar size={48}>周</Avatar><div><strong>周予</strong><p>演示服务账号</p></div></div><div className="ds-service-item tw:flex tw:items-center tw:gap-[14px] tw:p-[17px_0] tw:[border-bottom:1px_solid_var(--ds-example-border)] tw:[&>div]:[flex:1] tw:[&>div]:min-w-0 tw:[&_strong]:[font-size:14px] tw:[&_strong]:font-medium tw:[&_strong]:leading-[1.6] tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:[font-size:12px] tw:[&_p]:leading-[1.6] tw:[&_p]:m-[3px_0_0]"><span className="ds-service-icon tw:[place-items:center] tw:shrink-0 tw:flex tw:items-center tw:justify-center tw:size-[50px] tw:rounded-[12px] tw:bg-[var(--ds-primary-bg)] tw:text-[var(--ds-primary)] tw:[font-size:24px]"><CheckCircleOutlined /></span><div><strong>通知偏好</strong><p>接收预约变更与服务提醒</p></div><Switch checked={notifications} aria-label="接收服务提醒" onChange={checked => { setNotifications(checked); message.success(checked ? '已开启演示服务提醒' : '已关闭演示服务提醒'); }} /></div><Alert type="info" title="这是移动服务的 Web 组合示例" description="可用于验证布局与交互；原生应用和小程序需使用各自的组件实现。" showIcon /></div>}
          <nav className="ds-mobile-bottom tw:flex tw:[justify-content:space-around] tw:[border-top:1px_solid_var(--ds-example-border)] tw:pt-[18px] tw:mt-7" aria-label="移动服务导航">{[{ key: 'home', label: '服务', icon: <HomeOutlined /> }, { key: 'bookings', label: '预约', icon: <CalendarOutlined /> }, { key: 'account', label: '我的', icon: <UserOutlined /> }].map(item => <button key={item.key} className="ds-mobile-nav tw:border-0 tw:[background:none] tw:p-[4px_8px] tw:[font:inherit] tw:[font-size:12px] tw:flex tw:flex-col tw:items-center tw:gap-[7px] tw:text-[var(--ds-example-muted)] tw:cursor-pointer tw:min-w-[50px] tw:min-h-11 tw:[&_.anticon]:[font-size:20px] tw:[&[aria-current=page]]:text-[var(--ds-example-primary)] tw:[&:focus-visible]:[outline:2px_solid_var(--ds-example-primary)] tw:[&:focus-visible]:[outline-offset:2px] tw:[&:focus-visible]:rounded-[6px]" aria-current={active === item.key ? 'page' : undefined} onClick={() => setActive(item.key)}>{item.icon}<span>{item.label}</span></button>)}</nav>
        </div>
        <div className="ds-pattern-principles tw:flex tw:flex-col tw:gap-6 tw:max-w-[360px] tw:[&_h3]:[font-size:16px] tw:[&_h3]:font-semibold tw:[&_h3]:m-[0_0_7px] tw:[&_p]:[font-size:13px] tw:[&_p]:leading-[1.8] tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:m-0 tw:at-most-1000:max-w-full tw:at-most-700:max-w-[390px]"><div><h3>一屏围绕一个任务</h3><p>帮助检索和预约承接同一个需求。主操作固定使用大尺寸，辅助入口收在任务附近。</p></div><div><h3>信息随状态变化</h3><p>预约后原位显示确认信息，并同步到「我的预约」。无结果时给出清除搜索的动作。</p></div><div><h3>触控保留呼吸空间</h3><p>主要操作、时段选择和导航提供至少 44px 的可操作高度。窄屏保持单列，避免把桌面多列直接压缩。</p></div></div>
      </div>
    </div>
    <div className="ds-pattern-caption tw:flex tw:gap-6 tw:flex-wrap tw:items-start tw:m-[18px_0_0] tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:leading-[1.8] tw:[&_strong]:font-medium tw:[&_strong]:text-[var(--ds-example-text)] tw:at-most-700:gap-2 tw:at-most-700:flex-col"><span><strong>适用于</strong> 服务预约、帮助中心、轻量工具。</span><span><strong>演示说明</strong> 时段、资料与预约状态均为当前页面的演示数据。</span></div>
  </>;
}

function CommercialPattern() {
  const { message } = App.useApp();
  const [ctaOpen, setCtaOpen] = useState(false);
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
  const features = [
    { eyebrow: '价值主张', title: '说清楚产品价值', text: '明确产品帮助谁，以及它解决哪一类真实问题。' },
    { eyebrow: '产品证据', title: '让能力可以感知', text: '用实际界面、流程和案例建立信任。' },
    { eyebrow: '行动入口', title: '让下一步自然发生', text: '围绕一个主要目标设置清楚的操作入口。' },
  ];
  const stages = [
    { eyebrow: '起点', title: '明确目标', text: '需求、约束与预期先对齐。' },
    { eyebrow: '协作', title: '同步进展', text: '责任、讨论与决策彼此可见。' },
    { eyebrow: '落点', title: '确认交付', text: '成果与后续行动自然衔接。' },
  ];
  return <>
    <div className="ds-pattern-workspace tw:overflow-hidden tw:p-0 tw:[border:1px_solid_var(--ds-example-border)] tw:bg-[var(--ds-example-bg)] tw:rounded-[var(--ds-example-radius,12px)] tw:min-w-0">
      <div className="ds-commercial-nav tw:flex tw:items-center tw:justify-between tw:gap-4 tw:p-[18px_28px] tw:[border-bottom:1px_solid_var(--ds-example-border)] tw:at-most-700:px-5">
        <div className="tw:flex tw:items-center tw:gap-3"><span className="tw:grid tw:size-10 tw:place-items-center tw:rounded-[11px] tw:bg-[#102923]" aria-hidden="true"><svg className="tw:w-[25px] tw:h-[15px]" viewBox="0 0 30 18" fill="none"><path d="M1 14.5 8 4" stroke="#42A136" strokeWidth="2.4" strokeLinecap="round" /><path d="m8 4 6.5 10.5L21 4" stroke="#B1C640" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><path d="m21 4 8 10.5" stroke="#17A4BD" strokeWidth="2.4" strokeLinecap="round" /></svg></span><div className="tw:flex tw:flex-col"><strong className="tw:[font-size:13px] tw:tracking-[.04em]">CLIENT BRAND</strong><span className="tw:text-[var(--ds-example-muted)] tw:[font-size:10px]">客户项目 · 品牌示例</span></div></div>
        <nav className="tw:flex tw:items-center tw:gap-6 tw:text-[var(--ds-example-muted)] tw:[font-size:12px] tw:at-most-700:hidden" aria-label="商业展示页面示意导航"><button type="button" className="tw:border-0 tw:bg-transparent tw:p-0 tw:[font:inherit] tw:text-inherit tw:cursor-pointer tw:[&:hover]:text-[var(--ds-example-primary)] tw:[&:focus-visible]:[outline:2px_solid_var(--ds-example-primary)] tw:[&:focus-visible]:[outline-offset:3px]" onClick={() => scrollTo('commercial-value')}>产品价值</button><button type="button" className="tw:border-0 tw:bg-transparent tw:p-0 tw:[font:inherit] tw:text-inherit tw:cursor-pointer tw:[&:hover]:text-[var(--ds-example-primary)] tw:[&:focus-visible]:[outline:2px_solid_var(--ds-example-primary)] tw:[&:focus-visible]:[outline-offset:3px]" onClick={() => scrollTo('commercial-proof')}>如何工作</button><Button size="small" type="primary" onClick={() => setCtaOpen(true)}>预约交流</Button></nav>
        <Button className="tw:hidden tw:at-most-700:inline-flex" size="small" type="primary" onClick={() => setCtaOpen(true)}>预约交流</Button>
      </div>
      <section id="commercial-value" className="ds-commercial-hero tw:grid tw:[grid-template-columns:.88fr_1.12fr] tw:gap-12 tw:items-center tw:p-[52px_42px] tw:[background:linear-gradient(145deg,var(--ds-example-bg),var(--ds-example-subtle))] tw:at-most-1000:gap-8 tw:at-most-1000:p-8 tw:at-most-700:[grid-template-columns:1fr] tw:at-most-700:p-6">
        <div className="tw:min-w-0">
          <div className="tw:flex tw:items-center tw:gap-3 tw:text-[var(--ds-example-primary)] tw:[font-size:10px] tw:[letter-spacing:.12em] tw:font-semibold"><span className="tw:inline-flex tw:gap-[3px]" aria-hidden="true"><i className="tw:h-[3px] tw:w-4 tw:rounded-full tw:bg-[#42A136]" /><i className="tw:h-[3px] tw:w-4 tw:rounded-full tw:bg-[#B1C640]" /><i className="tw:h-[3px] tw:w-4 tw:rounded-full tw:bg-[#17A4BD]" /></span>PRODUCT STORY / BRAND EXPERIENCE</div>
          <h2 className="tw:max-w-[13ch] tw:m-[22px_0_14px] tw:[font-size:clamp(34px,4.3vw,54px)] tw:leading-[1.08] tw:[letter-spacing:-.055em] tw:font-semibold">把协作的每一步，清楚连接起来。</h2>
          <p className="tw:max-w-[52ch] tw:m-0 tw:text-[var(--ds-example-muted)] tw:[font-size:14px] tw:leading-[1.9]">从目标、团队到交付，让工作自然衔接。清楚表达产品价值，下一步才更容易发生。</p>
          <div className="tw:flex tw:items-center tw:gap-3 tw:flex-wrap tw:mt-7"><Button type="primary" size="large" onClick={() => setCtaOpen(true)}>预约产品演示 <ArrowRightOutlined /></Button><Button size="large" onClick={() => scrollTo('commercial-proof')}>了解产品</Button></div>
          <div className="tw:flex tw:items-center tw:gap-2 tw:mt-6 tw:text-[var(--ds-example-muted)] tw:[font-size:11px]"><CheckCircleOutlined className="tw:text-[var(--ds-example-primary)]" />目标、协作与交付在同一条体验路径中</div>
        </div>
        <div className="ds-commercial-product tw:relative tw:isolate tw:overflow-hidden tw:rounded-[22px] tw:p-7 tw:text-white tw:[background:radial-gradient(ellipse_at_76%_12%,rgba(23,164,189,.16),transparent_40%),linear-gradient(145deg,#0D211C,#16352D_62%,#132B31)] tw:[box-shadow:0_30px_70px_-46px_rgba(16,35,38,.7)] tw:at-most-700:rounded-[18px] tw:at-most-700:p-5">
          <svg className="tw:pointer-events-none tw:absolute tw:inset-0 tw:h-full tw:w-full tw:opacity-[.44]" viewBox="0 0 720 360" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M40 184C120 184 122 94 208 94S294 258 382 258s88-148 174-148 82 74 124 74" stroke="#8EE2B5" strokeWidth="1.5" /><path d="M40 212h98c28 0 36-48 70-48s42 70 82 70 42-54 82-54" stroke="#35B9C4" strokeOpacity=".72" strokeWidth="1" /><circle cx="208" cy="94" r="5" fill="#B8D64D" /><circle cx="382" cy="258" r="5" fill="#8EE2B5" /><circle cx="556" cy="110" r="5" fill="#35B9C4" /></svg>
          <div className="tw:relative tw:z-10 tw:flex tw:items-center tw:justify-between tw:gap-3"><span className="tw:text-[rgba(255,255,255,.68)] tw:[font-size:10px] tw:[letter-spacing:.13em]">WORKSPACE / CONNECTION MAP</span><Tag className="tw:m-0! tw:bg-[rgba(141,230,185,.12)]! tw:text-[#A4ECC6]! tw:border-[rgba(164,236,198,.3)]!">产品示意</Tag></div>
          <div className="tw:relative tw:z-10 tw:mt-8 tw:mb-5"><span className="tw:block tw:text-[rgba(255,255,255,.62)] tw:[font-size:10px]">一条清晰的协作路径</span><strong className="tw:block tw:mt-1 tw:[font-size:18px] tw:tracking-[-.02em]">从目标到交付，信息彼此相连</strong></div>
          <div className="tw:relative tw:z-10 tw:grid tw:[grid-template-columns:repeat(3,minmax(0,1fr))] tw:gap-3 tw:at-most-700:grid-cols-1">{stages.map(stage => <article key={stage.eyebrow} className="tw:min-w-0 tw:rounded-[14px] tw:p-4 tw:[border:1px_solid_rgba(255,255,255,.15)] tw:bg-[rgba(7,23,21,.62)] tw:[backdrop-filter:blur(8px)]"><div className="tw:flex tw:items-center tw:gap-2 tw:text-[#A7E8C4] tw:[font-size:10px] tw:[letter-spacing:.08em]"><i className="tw:inline-block tw:size-[7px] tw:rounded-full tw:bg-[#8EE2B5] tw:[box-shadow:0_0_0_4px_rgba(141,230,185,.1)]" aria-hidden="true" />{stage.eyebrow}</div><h3 className="tw:m-[16px_0_5px] tw:[font-size:16px] tw:font-semibold">{stage.title}</h3><p className="tw:m-0 tw:text-[rgba(255,255,255,.68)] tw:[font-size:11px] tw:leading-[1.7]">{stage.text}</p></article>)}</div>
          <div className="tw:relative tw:z-10 tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mt-6 tw:pt-4 tw:[border-top:1px_solid_rgba(255,255,255,.14)] tw:text-[rgba(255,255,255,.6)] tw:[font-size:10px]"><span>目标 · 协作 · 交付</span><span className="tw:flex tw:items-center tw:gap-2"><i className="tw:inline-block tw:size-[6px] tw:rounded-full tw:bg-[#8EE2B5]" aria-hidden="true" />体验连贯</span></div>
        </div>
      </section>
      <section id="commercial-proof" className="ds-commercial-values tw:grid tw:[grid-template-columns:repeat(3,minmax(0,1fr))] tw:gap-5 tw:p-[28px_32px_32px] tw:at-most-700:[grid-template-columns:1fr] tw:at-most-700:gap-0 tw:at-most-700:p-[8px_24px_20px]">
        {features.map(item => <article key={item.eyebrow} className="tw:min-w-0 tw:p-[15px_12px] tw:[border-top:1px_solid_var(--ds-example-border)]"><span className="tw:text-[var(--ds-example-primary)] tw:[font-size:10px] tw:[letter-spacing:.1em]">{item.eyebrow}</span><h3 className="tw:m-[10px_0_6px] tw:[font-size:15px] tw:font-semibold">{item.title}</h3><p className="tw:m-0 tw:text-[var(--ds-example-muted)] tw:[font-size:12px] tw:leading-[1.8]">{item.text}</p></article>)}
      </section>
    </div>
    <div className="ds-pattern-caption tw:flex tw:gap-6 tw:flex-wrap tw:items-start tw:m-[18px_0_0] tw:text-[var(--ds-example-muted)] tw:[font-size:13px] tw:leading-[1.8] tw:[&_strong]:font-medium tw:[&_strong]:text-[var(--ds-example-text)] tw:at-most-700:gap-2 tw:at-most-700:flex-col"><span><strong>适用于</strong> 商业展示页、产品介绍、服务落地页与客户提案。</span><span><strong>组件基座</strong> 当前用 Ant Design 构成可操作示意；客户项目按自身技术栈选型。</span><span><strong>品牌边界</strong> 结构和体验规则可复用；客户项目替换为客户 Logo、品牌色、字体和真实内容。</span></div>
    <Modal title="转化入口示意" open={ctaOpen} onCancel={() => setCtaOpen(false)} onOk={() => { setCtaOpen(false); message.success('这是交互示意；接入项目需连接真实预约或销售流程。'); }} okText="确认示意" cancelText="返回">
      <p className="ds-muted tw:[font-size:13px] tw:leading-[1.8]">正式项目可在此连接预约表单、试用申请、咨询或购买流程，并提供清晰的隐私说明与提交反馈。</p>
    </Modal>
  </>;
}

const examples = {
  content: ContentPattern, media: EditorialPattern, settings: SettingsPattern, commercial: CommercialPattern,
  mobile: MobilePattern, data: AnalyticsExample, checkout: CheckoutExample, assistant: AssistantExample,
};

export default function PatternsView({ mode = 'light', tab }) {
  const current = scenarios.find(item => item.id === tab) || scenarios[0];
  const Demo = examples[current.id];
  const standalone = ['data', 'checkout', 'assistant'].includes(current.id);
  return <div className="ds-patterns-view tw:text-[var(--ds-example-text)] tw:min-w-0" style={useSurfaceTokens(mode)}>
    <PageHeading title="场景指南" description="按产品任务选择布局、组件与反馈方式。下方示例使用演示数据，可切换主题和密度检查实际效果。" />
    <nav aria-label="应用场景" className="tw:grid tw:grid-cols-4 tw:gap-2 tw:at-most-700:grid-cols-2 tw:mb-6">
      {scenarios.map(({ id, title, icon: Icon }) =>
        <a key={id} href={'#patterns?tab='+id} aria-current={current.id === id ? 'page' : undefined}
          className="tw:flex tw:items-center tw:justify-center tw:gap-2 tw:px-2 tw:min-h-12 tw:rounded-lg tw:bg-[var(--ds-bg)] tw:text-[var(--ds-ink)] tw:[border:1px_solid_var(--ds-line)] tw:transition-colors tw:hover:border-[var(--ds-primary)] tw:aria-[current=page]:bg-[var(--ds-primary-bg)] tw:aria-[current=page]:text-[var(--ant-token-color-primary-text)] tw:aria-[current=page]:border-[var(--ds-primary)] tw:aria-[current=page]:font-semibold">
          <Icon size={17} aria-hidden="true" />{title}
        </a>)}
    </nav>
    <div className="tw:grid tw:grid-cols-3 tw:gap-8 tw:py-2 tw:at-most-1250:gap-5 tw:at-most-767:grid-cols-1 tw:at-most-767:gap-3">
      {[['页面布局', current.layout], ['组件选择', current.controls], ['状态与适配', current.recovery]].map(([title, text]) =>
        <div key={title}><h2 className="tw:text-base tw:font-semibold tw:mb-2 tw:at-most-767:mb-1">{title}</h2>
          <p className="tw:leading-[1.85] tw:text-[var(--ds-muted)] tw:m-0">{text}</p>
        </div>)}
    </div>
    <div className="tw:flex tw:flex-wrap tw:gap-3 tw:items-center tw:justify-between tw:mt-7 tw:mb-4">
      <h2 className="tw:text-xl tw:font-semibold tw:m-0" aria-live="polite">{current.title}示例</h2>
      <a className="tw:inline-flex tw:items-center tw:gap-2 tw:min-h-11" href={'#components?category='+current.example}>相关组件 <ArrowRightOutlined aria-hidden="true" /></a>
    </div>
    {standalone ? <div className="tw:bg-[var(--ds-bg)] tw:p-8 tw:rounded-xl tw:[border:1px_solid_var(--ds-line)] tw:at-most-767:p-5 tw:[&_h2]:flex tw:[&_h2]:items-center tw:[&_h2]:gap-3 tw:[&_h2]:m-0 tw:[&_h2]:text-lg tw:[&_h2]:font-semibold tw:[&_h2_svg]:text-[var(--ds-primary)]">
      <Demo />
    </div> : <Demo />}
  </div>;
}
