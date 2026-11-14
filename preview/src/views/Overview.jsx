import React, { useRef, useState } from 'react';
import { App, Avatar, Button, Checkbox, ConfigProvider, Drawer, Empty, Form, Input, Modal, Progress, Segmented, Select, Space, Tag, theme } from 'antd';
import { ArrowRightOutlined, CheckCircleOutlined, FileTextOutlined, FolderOpenOutlined, PauseCircleOutlined, PlayCircleOutlined, PlusOutlined, TeamOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { createCohesionTheme, themeSource } from '../../../theme/create-theme.mjs';
import { useFocusReturn } from '../useFocusReturn.js';

function ProductPreview({ mode, stopped }) {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const [scene, setScene] = useState('content');
  const [previewing, setPreviewing] = useState(false);
  const [projects, setProjects] = useState([{ name: '品牌体验更新', done: true, label: '已完成' }, { name: '新产品上线准备', done: false, label: '进行中' }, { name: '组件规范整理', done: false, label: '待开始' }]);
  const [createOpen, setCreateOpen] = useState(false), [reading, setReading] = useState(false), [booking, setBooking] = useState(false);
  const readingTrigger = useRef(null);
  const afterReadingChange = useFocusReturn(reading, readingTrigger);
  const [projectForm] = Form.useForm(), [bookingForm] = Form.useForm();
  const completed = projects.filter(project => project.done).length;
  const productAccents = mode === 'light' ? themeSource.brand.productAccents.light : null;
  const contentAccentStyle = {
    '--ds-product-cyan': productAccents?.cyan.ink ?? token.colorPrimary,
    '--ds-product-cyan-wash': productAccents?.cyan.wash ?? token.colorPrimaryBg,
    '--ds-product-lime': productAccents?.lime.ink ?? token.colorPrimary,
    '--ds-product-lime-wash': productAccents?.lime.wash ?? token.colorPrimaryBg,
  };
  return <div className="ds-product-preview tw:relative tw:isolate tw:min-w-0 tw:[border:1px_solid_var(--ds-border)] tw:rounded-[16px] tw:bg-[var(--ds-bg)] tw:[box-shadow:var(--ant-token-box-shadow-tertiary)] tw:overflow-hidden tw:[&::before]:[content:''] tw:[&::before]:absolute tw:[&::before]:inset-[0_0_auto] tw:[&::before]:z-10 tw:[&::before]:h-[2px] tw:[&::before]:[background:linear-gradient(90deg,var(--ant-token-color-primary),#17A4BD_52%,transparent)]" style={contentAccentStyle}>
    <div className="ds-product-toolbar tw:relative tw:p-[14px_20px] tw:bg-[linear-gradient(112deg,#102326,#15392F)] tw:text-white tw:[border-bottom:1px_solid_rgba(255,255,255,.12)] tw:flex tw:items-center tw:justify-between tw:[font-size:10px] tw:[letter-spacing:.1em] tw:[&_>_span]:flex tw:[&_>_span]:items-center tw:[&_>_span]:gap-[9px] tw:[&_>_span]:whitespace-nowrap tw:[&_>_span_.ds-live-dot]:inline-block tw:[&_>_span_.ds-live-dot]:size-[7px] tw:[&_>_span_.ds-live-dot]:rounded-full tw:[&_>_span_.ds-live-dot]:bg-[#8DE6B9] tw:[&_>_span_.ds-live-dot]:[box-shadow:0_0_12px_rgba(141,230,185,.75)] tw:[&_>_span_.ds-toolbar-divider]:text-[rgba(255,255,255,.35)] tw:[&_>_span_.ds-toolbar-edition]:text-[rgba(255,255,255,.62)] tw:at-most-767:[&_>_span_.ds-toolbar-edition]:hidden tw:[&_>_.ant-tag]:m-0! tw:[&_>_.ant-tag]:[font-size:10px]! tw:at-most-767:px-4"><span><i className="ds-live-dot" aria-hidden="true" />LIVE INTERFACE<i className="ds-toolbar-divider" aria-hidden="true">/</i><span className="ds-toolbar-edition">COHESION · 02.0</span></span><Tag className="tw:bg-[rgba(141,230,185,.12)]! tw:text-[#A4ECC6]! tw:border-[rgba(164,236,198,.3)]!">可交互</Tag></div>
    <div className="ds-product-scenes tw:p-[16px_20px_0] tw:at-most-767:px-4 tw:at-most-360:[&_.ant-segmented-item-label]:px-2"><Segmented block aria-label="预览业务场景" value={scene} onChange={setScene} options={[{ label: '工具', value: 'tool', icon: <FolderOpenOutlined /> }, { label: '内容', value: 'content', icon: <FileTextOutlined /> }, { label: '服务', value: 'service', icon: <TeamOutlined /> }]} /></div>
    <div className="ds-product-body tw:p-[24px_24px_20px] tw:min-h-[346px] tw:at-most-1250:p-5 tw:at-most-767:min-h-[330px] tw:at-most-767:px-4">
      {scene === 'tool' && <>
        <div className="ds-product-title tw:flex tw:justify-between tw:items-center tw:gap-4 tw:mb-6 tw:[&_h3]:[font-size:18px] tw:[&_h3]:leading-[1.5] tw:[&_h3]:m-[0_0_4px] tw:[&_h3]:[font-weight:var(--ds-strong)] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:mb-0 tw:at-most-767:[&_h3]:[font-size:17px] tw:at-most-767:[&_.ant-avatar-group]:hidden"><div><h3>你好，设计团队</h3><p>让今天的协作，顺畅一点。</p></div><Avatar.Group size="small"><Avatar>林</Avatar><Avatar>陈</Avatar><Avatar>周</Avatar></Avatar.Group></div>
        <div className="ds-mini-progress tw:grid tw:[grid-template-columns:1fr_auto] tw:gap-x-4 tw:[font-size:12px] tw:pb-2 tw:[&_strong]:font-medium tw:[&_strong]:tabular-nums tw:[&_.ant-progress]:[grid-column:1_/_-1]"><span>本周项目</span><strong>{completed} / {projects.length}</strong><Progress percent={Math.round(completed / projects.length * 100)} showInfo={false} size="small" strokeColor={token.colorPrimary} /></div>
        <div className="ds-project-list">{projects.map((project, index) => <div className="ds-project-row tw:min-h-[46px] tw:p-[10px_0] tw:flex tw:gap-2 tw:justify-between tw:items-center tw:[border-bottom:1px_solid_var(--ds-line)] tw:[&_.ant-checkbox-wrapper]:min-w-0 tw:[&_.ant-checkbox-wrapper]:[flex:1] tw:[&_.ant-tag]:m-0 tw:[&_.ant-tag]:[font-size:11px] tw:[&_.ant-tag]:whitespace-nowrap" key={`${project.name}-${index}`}><Checkbox checked={project.done} onChange={event => setProjects(values => values.map((item, i) => i === index ? { ...item, done: event.target.checked } : item))}>{project.name}</Checkbox><Tag color={project.done ? 'success' : index === 1 ? 'processing' : undefined}>{project.done ? '已完成' : project.label}</Tag></div>)}</div>
        <div className="ds-product-bottom tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mt-5 tw:[&_>_span]:[font-size:11px] tw:[&_>_span]:text-[var(--ds-muted)] tw:at-most-1250:[&_>_span]:max-w-[13ch] tw:at-most-767:[&_>_span]:max-w-[15ch] tw:at-most-360:items-end tw:at-most-360:[&_>_span]:[font-size:10px] tw:at-most-360:[&_>_span]:max-w-[13ch]"><span>同一套控件，贯穿每一步协作。</span><Button type="primary" icon={<PlusOutlined />} onClick={() => { projectForm.resetFields(); setCreateOpen(true); }}>创建项目</Button></div>
      </>}
      {scene === 'content' && <>
        <header className="ds-product-title tw:flex tw:justify-between tw:items-end tw:gap-4 tw:mb-4 tw:[&_h3]:[font-size:18px] tw:[&_h3]:leading-[1.45] tw:[&_h3]:m-[0_0_3px] tw:[&_h3]:[font-weight:var(--ds-strong)] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:mb-0 tw:at-most-767:items-start">
          <div><h3>内容现场</h3><p>声音、影像与观点，各有自己的节奏。</p></div>
          <span className="tw:shrink-0 tw:text-[var(--ds-muted)] tw:[font-size:10px] tw:[letter-spacing:.08em] tw:[font-variant-numeric:tabular-nums]">COHESION · 04</span>
        </header>
        <article className="ds-editorial-feature tw:grid tw:[grid-template-columns:minmax(0,1.05fr)_minmax(170px,.95fr)] tw:gap-4 tw:items-stretch tw:min-w-0 tw:p-[14px] tw:rounded-[12px] tw:overflow-hidden tw:[border:1px_solid_var(--ds-example-border)] tw:[background:linear-gradient(135deg,color-mix(in_srgb,var(--ds-product-cyan-wash)_76%,var(--ds-example-bg)),var(--ds-example-bg)_68%)] tw:at-most-767:[grid-template-columns:1fr] tw:at-most-767:gap-3">
          <div className="ds-editorial-copy tw:min-w-0 tw:flex tw:items-start tw:flex-col tw:justify-center tw:p-[4px_3px] tw:[&_h4]:[font-size:22px] tw:[&_h4]:leading-[1.43] tw:[&_h4]:[letter-spacing:-.025em] tw:[&_h4]:font-semibold tw:[&_h4]:m-[12px_0_7px] tw:[&_p]:[font-size:12px] tw:[&_p]:leading-[1.75] tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:m-0 tw:at-most-767:[&_h4]:[font-size:21px]">
            <Tag className="tw:m-0! tw:[font-size:10px]! tw:[line-height:20px]! tw:px-[8px]! tw:text-[var(--ds-product-cyan)]! tw:bg-[var(--ds-product-cyan-wash)]! tw:border-transparent!">专题 · 媒体观察</Tag>
            <h4>让声音，拥有<br className="tw:at-most-767:hidden" />看得见的节奏。</h4>
            <p>从现场、灵感到数据，让每种表达都有自己的空间。</p>
            <div className="ds-editorial-byline tw:flex tw:flex-wrap tw:items-center tw:gap-[7px] tw:mt-3 tw:text-[var(--ds-example-muted)] tw:[font-size:10px]"><span>逐科编辑部</span><span aria-hidden="true">·</span><span>8 分钟阅读</span></div>
            <div className="ds-editorial-player tw:flex tw:items-center tw:gap-2 tw:mt-4 tw:w-full">
              <Button type="text" size="small" className="tw:shrink-0 tw:px-0! tw:[font-size:11px]! tw:text-[var(--ds-product-cyan)]! tw:at-most-767:min-h-11" icon={previewing ? <PauseCircleOutlined /> : <PlayCircleOutlined />} aria-pressed={previewing} onClick={() => setPreviewing(value => !value)}>{previewing ? '暂停演示' : '播放演示'}</Button>
              <div className="tw:flex tw:items-center tw:gap-[2px] tw:flex-1 tw:h-6" aria-hidden="true">
                {Array.from({ length: 18 }, (_, index) => <span key={index} className={`tw:flex-1 tw:rounded-full tw:bg-[var(--ds-product-cyan)] tw:[height:var(--ds-signal-bar-height)] ${previewing && index < 7 ? 'tw:opacity-90' : 'tw:opacity-25'} ${stopped ? 'tw:transition-none' : 'tw:transition-opacity tw:duration-[280ms] tw:motion-reduce:transition-none'}`} style={{ '--ds-signal-bar-height': `${5 + ((index * 7) % 14)}px` }} />)}
              </div>
            </div>
            <div className="ds-editorial-actions tw:flex tw:items-center tw:gap-3 tw:mt-2 tw:flex-wrap"><Button ref={readingTrigger} type="link" className="tw:px-0! tw:font-medium! tw:at-most-767:min-h-11" onClick={() => setReading(true)}>阅读全文 <ArrowRightOutlined /></Button><span className="tw:text-[var(--ds-example-muted)] tw:[font-size:10px]" role="status" aria-live="polite">{previewing ? '波形状态演示中' : '短片与专题示例'}</span></div>
          </div>
          <figure className="ds-editorial-art tw:relative tw:min-h-[206px] tw:m-0 tw:overflow-hidden tw:rounded-[9px] tw:bg-[#102A28] tw:at-most-767:order-first tw:at-most-767:min-h-[156px]">
            <img src="./dist/graphics/cohesion-signal.svg" alt="" aria-hidden="true" className="tw:absolute tw:inset-0 tw:size-full tw:object-cover" />
            <figcaption className="tw:absolute tw:inset-[auto_10px_9px] tw:flex tw:justify-between tw:items-center tw:gap-2 tw:text-white tw:[font-size:9px] tw:[letter-spacing:.08em] tw:[text-shadow:0_1px_6px_rgba(0,0,0,.6)]"><span>FIELD NOTES / SIGNAL STUDY</span><span>01 — 04</span></figcaption>
          </figure>
        </article>
        <div className="ds-editorial-related tw:grid tw:[grid-template-columns:repeat(2,minmax(0,1fr))] tw:gap-3 tw:mt-3 tw:at-most-360:[grid-template-columns:1fr]">
          <article className="tw:min-w-0 tw:p-[10px_12px] tw:rounded-[9px] tw:bg-[var(--ds-product-cyan-wash)] tw:[border-top:2px_solid_var(--ds-product-cyan)]"><span className="tw:block tw:text-[var(--ds-product-cyan)] tw:[font-size:10px] tw:mb-1">影像观察 · 04 min</span><h4 className="tw:m-0 tw:[font-size:12px] tw:leading-[1.55]">留一点空间，让画面自己说话</h4></article>
          <article className="tw:min-w-0 tw:p-[10px_12px] tw:rounded-[9px] tw:bg-[var(--ds-product-lime-wash)] tw:[border-top:2px_solid_var(--ds-product-lime)]"><span className="tw:block tw:text-[var(--ds-product-lime)] tw:[font-size:10px] tw:mb-1">声音与设计 · 06 min</span><h4 className="tw:m-0 tw:[font-size:12px] tw:leading-[1.55]">从一段频率，读出内容的情绪</h4></article>
        </div>
      </>}
      {scene === 'service' && <><div className="ds-product-title tw:flex tw:justify-between tw:items-center tw:gap-4 tw:mb-6 tw:[&_h3]:[font-size:18px] tw:[&_h3]:leading-[1.5] tw:[&_h3]:m-[0_0_4px] tw:[&_h3]:[font-weight:var(--ds-strong)] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:mb-0 tw:at-most-767:[&_h3]:[font-size:17px] tw:at-most-767:[&_.ant-avatar-group]:hidden"><div><h3>把下一步，交给清晰的服务</h3><p>从了解、选择到确认，每一步都有回应。</p></div></div><div className="ds-service-offer tw:flex tw:gap-4 tw:items-center tw:mb-6 tw:p-[20px_0] tw:[border-block:1px_solid_var(--ds-line)] tw:[&_h4]:[font-size:16px] tw:[&_h4]:m-[0_0_5px] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:m-[0_0_10px] tw:[&_.ant-tag]:[font-size:11px] tw:[&_.ant-tag]:m-0"><span className="ds-service-icon tw:[place-items:center] tw:shrink-0 tw:flex tw:items-center tw:justify-center tw:size-[50px] tw:rounded-[12px] tw:bg-[var(--ds-primary-bg)] tw:text-[var(--ds-primary)] tw:[font-size:24px]"><TeamOutlined /></span><div><h4>产品体验咨询</h4><p>30 分钟线上沟通 · 服务流程演示</p><Space size={6} wrap><Tag>预约确认</Tag><Tag>进度提醒</Tag><Tag>可修改时间</Tag></Space></div></div><div className="ds-service-checks tw:flex tw:gap-4 tw:[font-size:12px] tw:text-[var(--ds-muted)] tw:mb-6 tw:[&_.anticon]:text-[var(--ds-primary)] tw:at-most-360:flex-col tw:at-most-360:gap-2"><span><CheckCircleOutlined /> 选择合适的时间</span><span><CheckCircleOutlined /> 确认你的预约信息</span></div><Button type="primary" size="large" block onClick={() => { bookingForm.resetFields(); setBooking(true); }}>体验预约流程</Button></>}
    </div>
    <Modal open={createOpen} title="创建演示项目" okText="创建项目" cancelText="取消" onCancel={() => setCreateOpen(false)} onOk={() => projectForm.submit()} destroyOnHidden><Form form={projectForm} layout="vertical" onFinish={({ name }) => { setProjects(items => [...items, { name: name.trim(), done: false, label: '待开始' }]); setCreateOpen(false); message.success('项目已添加到当前演示列表'); }}><Form.Item name="name" label="项目名称" rules={[{ required: true, whitespace: true, message: '请输入项目名称' }, { max: 24, message: '项目名称最多 24 个字' }]}><Input placeholder="例如 移动端体验优化…" autoComplete="off" maxLength={24} /></Form.Item></Form></Modal>
    <Drawer afterOpenChange={afterReadingChange} title="设计观察 · 示例文章" open={reading} onClose={() => setReading(false)} size={480} destroyOnHidden><div className="ds-article-reader tw:leading-[1.9] tw:[&_h2]:[font-size:28px] tw:[&_h2]:leading-[1.5] tw:[&_h2]:m-[24px_0] tw:[&_h3]:mt-8"><Tag>演示内容</Tag><h2>一致的设计，如何走进每一个产品？</h2><p>好的统一，不是让每个页面看起来完全相同，而是让用户对相似的操作始终有相同的预期。</p><h3>先统一规则，再组合场景</h3><p>按钮的操作层级、输入的校验反馈、导航的位置关系，都由同一套基础规则维护。内容、工具与服务按自己的任务组织这些组件。</p><h3>让变化可理解</h3><p>动效说明信息从哪里来、接下来会去哪里。成功反馈确认结果，错误文案给出下一步。浅深主题与不同密度下，这些关系保持一致。</p></div></Drawer>
    <Modal open={booking} title="体验预约流程" okText="确认演示预约" cancelText="取消" onCancel={() => setBooking(false)} onOk={() => bookingForm.submit()} destroyOnHidden><Form form={bookingForm} layout="vertical" onFinish={() => { setBooking(false); message.success('演示预约已确认，不会提交到真实服务'); }}><Form.Item label="称呼" name="name" rules={[{ required: true, whitespace: true, message: '请填写你的称呼' }]}><Input autoComplete="off" placeholder="例如 林同学…" /></Form.Item><Form.Item label="意向时段" name="time" rules={[{ required: true, message: '请选择意向时段' }]}><Select placeholder="选择一个演示时段" options={[{ value: 'morning', label: '上午 10:00–10:30' }, { value: 'afternoon', label: '下午 14:00–14:30' }]} /></Form.Item><p className="ds-muted tw:[font-size:13px] tw:leading-[1.7] tw:text-[var(--ds-muted)]">此处仅演示交互，不产生真实预约。</p></Form></Modal>
    </div>;
}

function ThemeSample({ mode, compact, stopped }) {
  return <ConfigProvider theme={{ ...createCohesionTheme({ mode, compact, reducedMotion: stopped }), inherit: false }}><App component={false}><ThemeSampleBody mode={mode} /></App></ConfigProvider>;
}
function ThemeSampleBody({ mode }) {
  const { token } = theme.useToken(), { message } = App.useApp();
  return <div className="ds-theme-sample tw:bg-[var(--sample-bg)] tw:text-[var(--sample-text)] tw:border-[var(--sample-line)] tw:p-7 tw:border tw:border-solid tw:rounded-[12px] tw:[&_h3]:[font-size:22px] tw:[&_h3]:mb-3 tw:[&_p]:[font-size:13px] tw:[&_p]:leading-[1.8] tw:[&_p]:mb-6 tw:at-most-767:p-6" style={{ "--sample-bg": token.colorBgContainer, "--sample-text": token.colorText, "--sample-line": token.colorBorderSecondary, "--sample-muted": token.colorTextSecondary }}><div className="ds-theme-sample-heading tw:flex tw:justify-between tw:items-center tw:gap-3 tw:mb-9 tw:[font-size:12px]"><span>{mode === 'light' ? '浅色主题' : '深色主题'}</span><Tag>{mode === 'light' ? '明亮环境' : '低光环境'}</Tag></div><h3>细节不同，体验一致。</h3><p className="tw:text-[var(--sample-muted)]">表面、文字、选中态和浮层由同一算法派生。</p><Space wrap><Button type="primary" onClick={() => message.success('组件交互保持一致')}>保存更改</Button><Button onClick={() => message.info('次要操作使用中性层级')}>次要操作</Button><Tag color="success">已同步</Tag></Space></div>;
}

export default function Overview({ compact, stopped, mode = 'light' }) {
  return (
    <div className="ds-overview">
      <div className="ds-overview-lead tw:grid tw:[grid-template-columns:.94fr_1.16fr] tw:gap-11 tw:items-center tw:m-[12px_0_64px] tw:min-[1600px]:gap-16 tw:at-most-1250:gap-7 tw:at-most-1250:[grid-template-columns:.9fr_1.1fr] tw:at-most-1023:gap-10 tw:at-most-767:[grid-template-columns:1fr] tw:at-most-767:mt-0 tw:at-most-767:mb-11 tw:at-most-767:gap-9">
        <div className="ds-overview-copy tw:[&_h1]:[font-size:44px] tw:[&_h1]:leading-[1.2] tw:[&_h1]:[letter-spacing:-.04em] tw:[&_h1]:[font-weight:var(--ds-strong)] tw:[&_h1]:mb-5 tw:[&_>_p]:text-[var(--ds-muted)] tw:[&_>_p]:[font-size:15px] tw:[&_>_p]:leading-[1.85] tw:[&_>_p]:mb-7 tw:min-[1600px]:[&_h1]:[font-size:48px] tw:at-most-1250:[&_h1]:[font-size:36px] tw:at-most-1250:[&_>_p]:[font-size:14px] tw:at-most-767:[&_h1]:[font-size:34px] tw:at-most-767:[&_h1]:mb-5 tw:at-most-767:[&_>_p]:max-w-[47ch] tw:at-most-767:[&_h1_br]:hidden tw:at-most-767:[&_h1]:max-w-[11ch]">
          <div className="ds-overview-kicker tw:flex tw:items-center tw:gap-[9px] tw:mb-5 tw:text-[var(--ds-muted)] tw:[font-size:10px] tw:[letter-spacing:.11em] tw:uppercase">
            <span className="ds-kicker-mark tw:inline-block tw:w-[18px] tw:h-[2px] tw:rounded-full tw:bg-[linear-gradient(90deg,var(--ant-token-color-primary),#17A4BD)]" aria-hidden="true" />
            <span>COHESION · DESIGN SYSTEM</span>
            <span className="ds-kicker-version tw:ml-1 tw:rounded-full tw:px-[7px] tw:py-[3px] tw:bg-[var(--ant-token-color-fill-quaternary)] tw:[letter-spacing:.04em]">02.0</span>
          </div>
          <h1>一套语言，<br /><span className="ds-overview-accent tw:text-[var(--ant-token-color-primary)]">连接每一种体验。</span></h1>
          <span className="ds-overview-title-rule tw:block tw:w-14 tw:h-[3px] tw:rounded-full tw:mb-4 tw:bg-[linear-gradient(90deg,var(--ant-token-color-primary),#17A4BD)]" aria-hidden="true" />
          <p>把成熟的设计基础，变成属于逐科的产品体验。<br className="ds-desktop-break tw:at-most-1250:hidden" />从管理后台、C 端体验到商业展示，让每个细节自然一致。</p>
          <div className="ds-overview-actions tw:flex tw:gap-3 tw:flex-wrap"><Button type="primary" size="large" href="#components">Ant Design 组件 <ArrowRightOutlined /></Button><Button size="large" href="#shadcn">shadcn/ui 组件</Button></div>
          <div className="ds-overview-metrics tw:grid tw:[grid-template-columns:repeat(3,minmax(0,1fr))] tw:gap-3 tw:mt-8 tw:pt-5 tw:[border-top:1px_solid_var(--ds-line)]" aria-label="设计系统能力概览">
            {[{ value: '02', label: '组件体系' }, { value: '03', label: '产品场景' }, { value: '04', label: '主题模式' }].map(({ value, label }) => <div className="ds-overview-metric tw:min-w-0 tw:flex tw:items-baseline tw:gap-[8px] tw:pl-[13px] tw:[border-left:1px_solid_var(--ds-line)]" key={label}><strong className="tw:text-[var(--ds-ink)] tw:[font-size:22px] tw:[font-weight:var(--ds-strong)] tw:[letter-spacing:-.05em] tw:[font-variant-numeric:tabular-nums]">{value}</strong><span className="tw:text-[var(--ds-muted)] tw:[font-size:11px]">{label}</span></div>)}
          </div>
        </div>
        <ProductPreview mode={mode} stopped={stopped} />
      </div>
    <section className="ds-section tw:mt-12 tw:at-most-767:mt-10 ds-foundation-links">
      <div className="ds-section-header tw:mb-6 tw:[&_h2]:[font-size:var(--ant-token-font-size-heading3,_24px)] tw:[&_h2]:leading-[1.4] tw:[&_h2]:[font-weight:var(--ds-strong)] tw:[&_h2]:[letter-spacing:-.015em] tw:[&_h2]:mb-[10px] tw:[&_>_p]:max-w-[72ch] tw:[&_>_p]:text-[var(--ds-muted)] tw:[&_>_p]:leading-[1.8] tw:[&_>_p]:mb-0 tw:at-most-767:[&_h2]:[font-size:22px]">
        <h2>成熟的组件体系，清楚的接入方式</h2>
        <p>两套体系采用各自的组件基础，共享逐科品牌语义和交互原则。</p>
      </div>
      <div className="ds-link-columns tw:grid tw:[grid-template-columns:repeat(3,minmax(0,1fr))] tw:gap-5 tw:at-most-1023:[grid-template-columns:repeat(2,minmax(0,1fr))] tw:at-most-767:[grid-template-columns:1fr] tw:at-most-767:gap-3">
        {[
          { href: 'components', title: 'Ant Design', description: '完整主题算法与成熟组件，连接内容管理、工具和服务场景。', detail: '查看组件与状态', icon: FolderOpenOutlined },
          { href: 'shadcn', title: 'shadcn/ui', description: '品牌语义主题、Radix 交互和组件源码，按产品需要组合。', detail: '查看预设与组件', icon: PlusOutlined },
          { href: 'patterns', title: '场景模式', description: '把组件放回完整的任务中，体验搜索、创建和预约。', detail: '最后连接体验', icon: ThunderboltOutlined },
        ].map(({ href, title, description, detail, icon: Icon }, index) => (
          <a key={href} href={`#${href}`} className="ds-editorial-link cohesion-motion-card tw:block tw:min-w-0 tw:text-[var(--ds-ink)] tw:p-6 tw:bg-[var(--ds-bg)] tw:[border:1px_solid_var(--ds-line)] tw:rounded-[14px] tw:[box-shadow:0_12px_32px_-28px_var(--ant-token-color-text)] tw:[&:hover]:[border-color:var(--ant-token-color-primary-border)] tw:[&_>_div]:flex tw:[&_>_div]:items-center tw:[&_>_div]:gap-3 tw:[&_>_div]:mb-6 tw:[&_>_div]:text-[var(--ds-muted)] tw:[&_>_div]:[font-size:18px] tw:[&_>_div_.anticon:last-child]:ml-auto tw:[&_>_div_.anticon:last-child]:[font-size:14px] tw:[&_>_div_span]:[font-size:10px] tw:[&_>_div_span]:[letter-spacing:.08em] tw:[&_>_div_span]:[font-variant-numeric:tabular-nums] tw:[&_h3]:[font-size:18px] tw:[&_h3]:mb-3 tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:[font-size:13px] tw:[&_p]:leading-[1.8] tw:[&_p]:mb-6 tw:[&_>_span:last-child]:[font-size:12px] tw:[&_>_span:last-child]:text-[var(--ant-token-color-link)] tw:at-most-767:p-5 tw:at-most-767:[&_>_div]:mb-4 tw:at-most-767:[&_p]:max-w-[50ch] tw:motion-reduce:[transition:none]">
            <div><Icon aria-hidden="true" /><span>0{index + 1} / 03</span><ArrowRightOutlined aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <span>{detail}</span>
          </a>
        ))}
      </div>
    </section>
    <section className="ds-section ds-product-families tw:mt-14 tw:at-most-767:mt-10">
      <div className="ds-section-header tw:mb-6 tw:[&_h2]:[font-size:var(--ant-token-font-size-heading3,_24px)] tw:[&_h2]:leading-[1.4] tw:[&_h2]:[font-weight:var(--ds-strong)] tw:[&_h2]:[letter-spacing:-.015em] tw:[&_h2]:mb-[10px] tw:[&_>_p]:max-w-[72ch] tw:[&_>_p]:text-[var(--ds-muted)] tw:[&_>_p]:leading-[1.8] tw:[&_>_p]:mb-0 tw:at-most-767:[&_h2]:[font-size:22px]">
        <div className="tw:flex tw:items-center tw:gap-2 tw:mb-3 tw:text-[var(--ant-token-color-primary)] tw:[font-size:10px] tw:[letter-spacing:.12em] tw:font-semibold"><span className="tw:inline-block tw:w-5 tw:h-[2px] tw:rounded-full tw:bg-[linear-gradient(90deg,#42A136,#17A4BD)]" aria-hidden="true" />PRODUCT FAMILIES / 03</div>
        <h2>一个品牌家族，三种产品表达</h2>
        <p>先从用户任务和产品类型选组合方式，再用共同的品牌语义、状态和细节质量把体验连起来。</p>
      </div>
      <div className="tw:grid tw:[grid-template-columns:repeat(3,minmax(0,1fr))] tw:gap-4 tw:at-most-1023:[grid-template-columns:1fr]">
        {[
          { number: '01', title: '管理后台与工具', label: '效率 · 密度 · 可扫描', base: '优先评估 Ant Design', description: '围绕导航、表格、过滤、表单和批量操作构建工作流。数据密集时再选择紧凑密度，确保状态和操作始终清楚。', example: '内容管理与资料偏好' },
          { number: '02', title: 'C 端产品与服务', label: '信任 · 内容 · 主路径', base: '优先评估 shadcn/ui', description: '以用户目标组织内容和页面节奏，明确关键动作，优先验证移动触控、过程反馈与服务支持。', example: '服务预约与用户旅程' },
          { number: '03', title: '商业展示与客户项目', label: '定位 · 证据 · 转化', base: '按技术栈选择基础', description: '通过品牌叙事、产品价值、可信证据和清楚的行动入口完成表达。客户项目保留客户自己的名称、Logo 与视觉资产。', example: '商业展示模式 · 客户提案参考' },
        ].map(({ number, title, label, base, description, example }) => (
          <article key={number} className="ds-family-card cohesion-motion-card tw:relative tw:isolate tw:min-w-0 tw:overflow-hidden tw:rounded-[14px] tw:[border:1px_solid_var(--ds-line)] tw:bg-[var(--ds-bg)] tw:p-6 tw:[background-image:linear-gradient(145deg,color-mix(in_srgb,var(--ant-token-color-primary)_5%,transparent),transparent_58%)] tw:[box-shadow:0_18px_42px_-38px_var(--ds-ink)] tw:[&_h3]:m-[18px_0_9px] tw:[&_h3]:[font-size:17px] tw:[&_h3]:[font-weight:var(--ds-strong)] tw:[&_p]:m-0 tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:[font-size:13px] tw:[&_p]:leading-[1.8] tw:[&:hover]:[border-color:var(--ant-token-color-primary-border)] tw:at-most-767:p-5 tw:motion-reduce:[transition:none]">
            <div className="tw:flex tw:items-center tw:justify-between tw:gap-3 tw:text-[var(--ds-muted)] tw:[font-size:10px] tw:[letter-spacing:.08em]"><span>{label}</span><span className="tw:text-[var(--ant-token-color-primary)] tw:[font-variant-numeric:tabular-nums]">{number} / 03</span></div>
            <h3>{title}</h3>
            <span className="tw:inline-flex tw:rounded-full tw:px-[10px] tw:py-[5px] tw:bg-[var(--ant-token-color-fill-quaternary)] tw:text-[var(--ant-token-color-primary-text)] tw:[font-size:11px] tw:font-medium">{base}</span>
            <p className="tw:mt-4!">{description}</p>
            <div className="tw:mt-5 tw:pt-4 tw:[border-top:1px_solid_var(--ds-line)] tw:text-[var(--ds-muted)] tw:[font-size:11px]">参考方向 <span className="tw:ml-2 tw:text-[var(--ds-ink)]">{example}</span></div>
          </article>
        ))}
      </div>
      <div className="tw:grid tw:[grid-template-columns:1fr_1fr] tw:gap-4 tw:mt-4 tw:at-most-767:[grid-template-columns:1fr]">
        <div className="ds-family-core tw:relative tw:overflow-hidden tw:rounded-[14px] tw:p-6 tw:text-white tw:[background:linear-gradient(112deg,#102326,#15392F_58%,#143D48)] tw:[&>div]:relative tw:[&>div]:z-1 tw:at-most-767:p-5">
          <div className="tw:flex tw:items-center tw:gap-2 tw:mb-3 tw:[font-size:10px] tw:[letter-spacing:.1em] tw:text-[rgba(255,255,255,.7)]"><span className="tw:inline-block tw:w-[7px] tw:h-[7px] tw:rounded-full tw:bg-[#8DE6B9] tw:[box-shadow:0_0_12px_rgba(141,230,185,.7)]" aria-hidden="true" />COHESION BRAND CORE</div>
          <h3 className="tw:m-[0_0_8px] tw:[font-size:17px] tw:font-semibold">逐科自有产品，共享同一品牌核心</h3>
          <p className="tw:m-0 tw:text-[rgba(255,255,255,.76)] tw:[font-size:13px] tw:leading-[1.8]">Logo 与品牌识别、语义化色彩、排版节奏、交互反馈和完成度保持连贯；浅色、深色与不同业务仍有清楚的 COHESION 气质。</p>
          <div className="tw:flex tw:gap-[5px] tw:mt-5" role="img" aria-label="COHESION Logo 品牌色"><i className="tw:w-7 tw:h-[3px] tw:rounded-full tw:bg-[#42A136]" /><i className="tw:w-7 tw:h-[3px] tw:rounded-full tw:bg-[#B1C640]" /><i className="tw:w-7 tw:h-[3px] tw:rounded-full tw:bg-[#17A4BD]" /></div>
        </div>
        <div className="ds-family-flex tw:rounded-[14px] tw:p-6 tw:bg-[var(--ant-token-color-fill-quaternary)] tw:[border:1px_solid_var(--ds-line)] tw:at-most-767:p-5">
          <div className="tw:flex tw:items-center tw:gap-2 tw:mb-3 tw:text-[var(--ant-token-color-primary)] tw:[font-size:10px] tw:[letter-spacing:.1em] tw:font-semibold"><span className="tw:inline-block tw:w-5 tw:h-[2px] tw:rounded-full tw:bg-[var(--ant-token-color-primary)]" aria-hidden="true" />ROOM TO ADAPT</div>
          <h3 className="tw:m-[0_0_8px] tw:[font-size:17px] tw:font-semibold">共享风格，不复制页面模板</h3>
          <p className="tw:m-0 tw:text-[var(--ds-muted)] tw:[font-size:13px] tw:leading-[1.8]">布局、导航、信息密度、内容素材和装饰强度由场景决定。商业客户项目默认使用客户品牌；只把经过验证的组件组合、语义角色与交互方法带入项目。</p>
        </div>
      </div>
    </section>
    <section className="ds-section tw:mt-12 tw:at-most-767:mt-10"><div className="ds-section-header tw:mb-6 tw:[&_h2]:[font-size:var(--ant-token-font-size-heading3,_24px)] tw:[&_h2]:leading-[1.4] tw:[&_h2]:[font-weight:var(--ds-strong)] tw:[&_h2]:[letter-spacing:-.015em] tw:[&_h2]:mb-[10px] tw:[&_>_p]:max-w-[72ch] tw:[&_>_p]:text-[var(--ds-muted)] tw:[&_>_p]:leading-[1.8] tw:[&_>_p]:mb-0 tw:at-most-767:[&_h2]:[font-size:22px]"><h2>Ant Design 主题的两种光线</h2><p>两张卡片各自使用完整的独立主题。全局切换浅深主题时，局部预览保持对应配色；shadcn/ui 的主题在其独立入口展示。</p></div><div className="ds-theme-comparison tw:grid tw:[grid-template-columns:repeat(2,minmax(0,1fr))] tw:gap-5 tw:at-most-767:[grid-template-columns:1fr]"><ThemeSample mode="light" compact={compact} stopped={stopped} /><ThemeSample mode="dark" compact={compact} stopped={stopped} /></div></section>
    <section className="ds-overview-close tw:mt-16 tw:p-[36px_0_0] tw:[border-top:1px_solid_var(--ds-border)] tw:flex tw:items-center tw:justify-between tw:gap-6 tw:[&_h2]:[font-size:24px] tw:[&_h2]:mb-[10px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:m-0 tw:at-most-767:block tw:at-most-767:pt-7 tw:at-most-767:mt-11 tw:at-most-767:[&_.ant-btn]:mt-6"><div><h2>让规范真正进入产品。</h2><p>选择适合的组件体系，让预设、状态与后续产品一起生长。</p></div><Button size="large" href="#integration">开始接入 <ArrowRightOutlined /></Button></section>
  </div>
  );
}
