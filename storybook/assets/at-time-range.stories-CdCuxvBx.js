const n=e=>`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=${e.range_limit??7}
        enable_range_limit=${!!e.enable_range_limit}
        enable_relative_time=${e.enable_relative_time!==!1}
        ${e.show_all_time?"show_all_time":""}
        ${e.min_seconds?`min_seconds=${e.min_seconds}`:""}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    ${e.presets?`el.presets = ${JSON.stringify(e.presets)};`:""}
    el.selected_time_range = ${JSON.stringify(e.selected_time_range??{selected:{unit:"HOURS",value:1}})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
`,t=async({canvasElement:e,args:m})=>{await customElements.whenDefined("at-time-range");const o=e.querySelector("at-time-range"),u=e.querySelector("#debug-output");o&&(m.presets&&(o.presets=m.presets),o.selected_time_range=m.selected_time_range??{selected:{unit:"HOURS",value:1}},u&&(u.textContent="Initial: "+JSON.stringify(o.selected_time_range,null,2)),o.addEventListener("atuiTimeChange",W=>{u&&(u.textContent="atuiTimeChange: "+JSON.stringify(W.detail,null,2))}))},E={title:"Components/Time Range"},i=n.bind({});i.args={enable_range_limit:!0,enable_relative_time:!0,range_limit:7,show_all_time:!0,selected_time_range:{selected:"all"}};i.play=t;const a=n.bind({});a.args={enable_range_limit:!1,enable_relative_time:!1,show_all_time:!1,selected_time_range:{selected:{unit:"HOURS",value:1}}};a.play=t;const r=n.bind({});r.args={presets:[{unit:"MINUTES",value:15},{unit:"MINUTES",value:30},{unit:"HOURS",value:1},{unit:"HOURS",value:6},{unit:"HOURS",value:24}],enable_range_limit:!0,enable_relative_time:!1,range_limit:7,show_all_time:!1,selected_time_range:{selected:{unit:"MINUTES",value:15}}};r.play=t;const s=n.bind({});s.args={enable_range_limit:!0,enable_relative_time:!0,range_limit:30,show_all_time:!1,selected_time_range:{selected:{unit:"DAYS",value:7}}};s.play=t;const l=n.bind({});l.args={enable_range_limit:!1,enable_relative_time:!0,show_all_time:!0,selected_time_range:{selected:"all"}};l.play=t;const d=n.bind({});d.args={enable_range_limit:!0,enable_relative_time:!0,range_limit:400,show_all_time:!1,selected_time_range:{selected:{unit:"DAYS",value:7}}};d.play=t;const g=n.bind({});g.args={enable_range_limit:!0,enable_relative_time:!0,range_limit:7,min_seconds:1800,show_all_time:!1,selected_time_range:{selected:{unit:"HOURS",value:1}}};g.play=t;var _,c,p;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`args => \`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=\${args.range_limit ?? 7}
        enable_range_limit=\${args.enable_range_limit ? true : false}
        enable_relative_time=\${args.enable_relative_time !== false}
        \${args.show_all_time ? 'show_all_time' : ''}
        \${args.min_seconds ? \`min_seconds=\${args.min_seconds}\` : ''}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    \${args.presets ? \`el.presets = \${JSON.stringify(args.presets)};\` : ''}
    el.selected_time_range = \${JSON.stringify(args.selected_time_range ?? {
  selected: {
    unit: 'HOURS',
    value: 1
  }
})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
\``,...(p=(c=i.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var f,b,y;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`args => \`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=\${args.range_limit ?? 7}
        enable_range_limit=\${args.enable_range_limit ? true : false}
        enable_relative_time=\${args.enable_relative_time !== false}
        \${args.show_all_time ? 'show_all_time' : ''}
        \${args.min_seconds ? \`min_seconds=\${args.min_seconds}\` : ''}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    \${args.presets ? \`el.presets = \${JSON.stringify(args.presets)};\` : ''}
    el.selected_time_range = \${JSON.stringify(args.selected_time_range ?? {
  selected: {
    unit: 'HOURS',
    value: 1
  }
})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
\``,...(y=(b=a.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var v,x,S;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`args => \`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=\${args.range_limit ?? 7}
        enable_range_limit=\${args.enable_range_limit ? true : false}
        enable_relative_time=\${args.enable_relative_time !== false}
        \${args.show_all_time ? 'show_all_time' : ''}
        \${args.min_seconds ? \`min_seconds=\${args.min_seconds}\` : ''}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    \${args.presets ? \`el.presets = \${JSON.stringify(args.presets)};\` : ''}
    el.selected_time_range = \${JSON.stringify(args.selected_time_range ?? {
  selected: {
    unit: 'HOURS',
    value: 1
  }
})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
\``,...(S=(x=r.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var $,h,O;s.parameters={...s.parameters,docs:{...($=s.parameters)==null?void 0:$.docs,source:{originalSource:`args => \`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=\${args.range_limit ?? 7}
        enable_range_limit=\${args.enable_range_limit ? true : false}
        enable_relative_time=\${args.enable_relative_time !== false}
        \${args.show_all_time ? 'show_all_time' : ''}
        \${args.min_seconds ? \`min_seconds=\${args.min_seconds}\` : ''}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    \${args.presets ? \`el.presets = \${JSON.stringify(args.presets)};\` : ''}
    el.selected_time_range = \${JSON.stringify(args.selected_time_range ?? {
  selected: {
    unit: 'HOURS',
    value: 1
  }
})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
\``,...(O=(h=s.parameters)==null?void 0:h.docs)==null?void 0:O.source}}};var w,C,N;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`args => \`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=\${args.range_limit ?? 7}
        enable_range_limit=\${args.enable_range_limit ? true : false}
        enable_relative_time=\${args.enable_relative_time !== false}
        \${args.show_all_time ? 'show_all_time' : ''}
        \${args.min_seconds ? \`min_seconds=\${args.min_seconds}\` : ''}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    \${args.presets ? \`el.presets = \${JSON.stringify(args.presets)};\` : ''}
    el.selected_time_range = \${JSON.stringify(args.selected_time_range ?? {
  selected: {
    unit: 'HOURS',
    value: 1
  }
})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
\``,...(N=(C=l.parameters)==null?void 0:C.docs)==null?void 0:N.source}}};var J,T,R;d.parameters={...d.parameters,docs:{...(J=d.parameters)==null?void 0:J.docs,source:{originalSource:`args => \`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=\${args.range_limit ?? 7}
        enable_range_limit=\${args.enable_range_limit ? true : false}
        enable_relative_time=\${args.enable_relative_time !== false}
        \${args.show_all_time ? 'show_all_time' : ''}
        \${args.min_seconds ? \`min_seconds=\${args.min_seconds}\` : ''}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    \${args.presets ? \`el.presets = \${JSON.stringify(args.presets)};\` : ''}
    el.selected_time_range = \${JSON.stringify(args.selected_time_range ?? {
  selected: {
    unit: 'HOURS',
    value: 1
  }
})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
\``,...(R=(T=d.parameters)==null?void 0:T.docs)==null?void 0:R.source}}};var q,U,H;g.parameters={...g.parameters,docs:{...(q=g.parameters)==null?void 0:q.docs,source:{originalSource:`args => \`
<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">
    <at-time-range
        range_limit=\${args.range_limit ?? 7}
        enable_range_limit=\${args.enable_range_limit ? true : false}
        enable_relative_time=\${args.enable_relative_time !== false}
        \${args.show_all_time ? 'show_all_time' : ''}
        \${args.min_seconds ? \`min_seconds=\${args.min_seconds}\` : ''}
    />
    <pre id="debug-output" style="margin: 0; padding: 8px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; white-space: pre-wrap;">Waiting for selection...</pre>
</div>
<script>
(function() {
    var el = document.querySelector('at-time-range');
    var debug = document.querySelector('#debug-output');
    \${args.presets ? \`el.presets = \${JSON.stringify(args.presets)};\` : ''}
    el.selected_time_range = \${JSON.stringify(args.selected_time_range ?? {
  selected: {
    unit: 'HOURS',
    value: 1
  }
})};
    debug.textContent = 'Initial: ' + JSON.stringify(el.selected_time_range, null, 2);
    el.addEventListener('atuiTimeChange', function(e) {
        debug.textContent = 'atuiTimeChange: ' + JSON.stringify(e.detail, null, 2);
    });
})();
<\/script>
\``,...(H=(U=g.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};const I=["Default","PredefinedPresetsOnly","CustomPresetsShortRange","RelativeTimeWithPresets","WithAllTime","AllPresetsWithinRangeLimit","MinimumRange"];export{d as AllPresetsWithinRangeLimit,r as CustomPresetsShortRange,i as Default,g as MinimumRange,a as PredefinedPresetsOnly,s as RelativeTimeWithPresets,l as WithAllTime,I as __namedExportsOrder,E as default};
