import React from 'react';

const destinations = {
  'Prof. Yuanchun Shi': 'https://www.cs.tsinghua.edu.cn/csen/info/1306/4332.htm',
  'Prof. Yuntao Wang': 'https://pi.cs.tsinghua.edu.cn/lab/people/YuntaoWang/',
  'Tsinghua University PILab': 'https://pi.cs.tsinghua.edu.cn/',
  'Tsinghua University · PILab': 'https://pi.cs.tsinghua.edu.cn/',
  'Tsinghua University · School of Software': 'https://www.thss.tsinghua.edu.cn/',
  'Ant Group': 'https://www.antgroup.com/en',
};
const pattern = new RegExp(`(${Object.keys(destinations).map(text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');

export default function LinkedText({ children }) {
  return String(children).split(pattern).map((text, index) => destinations[text]
    ? <a className="context-link" href={destinations[text]} key={index} target="_blank" rel="noreferrer">{text}</a>
    : <React.Fragment key={index}>{text}</React.Fragment>);
}
