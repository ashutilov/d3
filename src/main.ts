import * as d3 from 'd3';
import birthData from '../data/birth';
import birthData2011 from '../data/birthData2011';
import quotes from '../data/quotes';
import type { QuoteRating } from '../data/types';

const color: Record<QuoteRating, string> = {
  G: '#3cff00',
  PG: '#f9ff00',
  'PG-13': '#ff9000',
  R: '#ff0000',
};

d3.select('#quotes')
  .style('list-style', 'none')
  .selectAll('li')
  .data(quotes)
  .enter()
  .append('li')
  .text((d) => d.quote)
  .style('padding', '10px')
  .style('margin', '15px')
  .style('font-size', '18px')
  .style('background-color', (d) => color[d.rating])
  .style('border-radius', '8px');

console.log(d3.selectAll('p').data([1, 2, 3, 4]));

/* Bar chart: monthly births in one year; #range selects the year (D3 v7: use event arg, not d3.event). */
const chartWidth = 600;
const chartHeight = 600;
const barPadding = 10;

const minYear = d3.min(birthData, (d) => d.year) ?? 1967;
const maxYear = d3.max(birthData, (d) => d.year) ?? 2014;
const maxBirths = d3.max(birthData, (d) => d.births) ?? 0;

const yScaleBirth = d3
  .scaleLinear()
  .domain([0, maxBirths])
  .range([chartHeight, 0]);

const firstYearRows = birthData.filter((d) => d.year === minYear);
const barWidth =
  firstYearRows.length > 0
    ? chartWidth / firstYearRows.length - barPadding
    : 40;

d3.select('#range')
  .property('min', minYear)
  .property('max', maxYear)
  .property('value', minYear);

d3.select('#chart-area')
  .attr('width', chartWidth)
  .attr('height', chartHeight)
  .selectAll('rect')
  .data(firstYearRows)
  .enter()
  .append('rect')
  .attr('width', barWidth)
  .attr('height', (d) => chartHeight - yScaleBirth(d.births))
  .attr('y', (d) => yScaleBirth(d.births))
  .attr('x', (_d, i) => (barWidth + barPadding) * i)
  .attr('fill', 'orange');

d3.select('#range').on('input', (event) => {
  const year = +(event.currentTarget as HTMLInputElement).value;
  const rows = birthData.filter((d) => d.year === year);
  const bw =
    rows.length > 0 ? chartWidth / rows.length - barPadding : barWidth;

  d3.select('#chart-area')
    .selectAll('rect')
    .data(rows)
    .join('rect')
    .attr('width', bw)
    .attr('height', (d) => chartHeight - yScaleBirth(d.births))
    .attr('y', (d) => yScaleBirth(d.births))
    .attr('x', (_d, i) => (bw + barPadding) * i)
    .attr('fill', 'orange');
});

/* scatterplots block */
const width = 500;
const height = 500;
const padding = 30;

const yScale = d3
  .scaleLinear()
  .domain(d3.extent(birthData2011, (d) => d.lifeExpectancy) as [number, number])
  .range([height - padding, padding]);

const xScale = d3
  .scaleLinear()
  .domain(
    d3.extent(birthData2011, (d) => d.births / d.population) as [
      number,
      number,
    ],
  )
  .range([padding, width - padding]);

const xAxis = d3
  .axisBottom(xScale)
  .tickSize(-height + 2 * padding)
  .tickSizeOuter(0);

const yAxis = d3
  .axisLeft(yScale)
  .tickSize(-width + 2 * padding)
  .tickSizeOuter(0);

const colorScale = d3
  .scaleLinear<string>()
  .domain(
    d3.extent(birthData2011, (d) => d.population / d.area) as [number, number],
  )
  .range(['lightgreen', 'black']);

const radiusScale = d3
  .scaleLinear()
  .domain(d3.extent(birthData2011, (d) => d.births) as [number, number])
  .range([2, 40]);

d3.select('#chart-area-2')
  .append('g')
  .attr('transform', 'translate(0, ' + (height - padding) + ')')
  .call(xAxis);

d3.select('#chart-area-2')
  .append('g')
  .attr('transform', 'translate(' + padding + ',0)')
  .call(yAxis);

d3.select('#chart-area-2')
  .attr('width', width)
  .attr('height', height)
  .selectAll('circle')
  .data(birthData2011)
  .enter()
  .append('circle')
  .attr('cx', (d) => xScale(d.births / d.population))
  .attr('cy', (d) => yScale(d.lifeExpectancy))
  .attr('fill', (d) => colorScale(d.population / d.area))
  .attr('r', (d) => radiusScale(d.births));

d3.select('#chart-area-2')
  .append('text')
  .attr('x', width / 2)
  .attr('y', height - padding)
  .attr('dy', '1.5em')
  .style('text-anchor', 'middle')
  .text('Birth per Capital');

d3.select('#chart-area-2')
  .append('text')
  .attr('x', width / 2)
  .attr('y', padding)
  .style('text-anchor', 'middle')
  .style('font-size', '1.5em')
  .text('Data on Births by Country in 2011');

d3.select('#chart-area-2')
  .append('text')
  .attr('transform', 'rotate(-90)')
  .attr('x', -height / 2)
  .attr('y', padding)
  .attr('dy', '-1.1em')
  .style('text-anchor', 'middle')
  .text('Life Expectancy');
