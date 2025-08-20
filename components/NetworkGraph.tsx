
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Node, Link, Status, NodeType, LinkType } from '../types';

interface NetworkGraphProps {
  nodes: Node[];
  links: Link[];
}

interface D3Node extends Node, d3.SimulationNodeDatum {
  x?: number;
  y?: number;
}
interface D3Link extends d3.SimulationLinkDatum<D3Node> {
    id: string;
    source: string | D3Node;
    target: string | D3Node;
    status: Status;
}

const statusColors: { [key in Status]: string } = {
  [Status.Operational]: '#22c55e', // green-500
  [Status.Delayed]: '#f97316', // orange-500
  [Status.Disrupted]: '#ef4444', // red-500
  [Status.Warning]: '#eab308', // yellow-500
};

const nodeTypeIcon = (type: NodeType) => {
    switch (type) {
        case NodeType.Headquarters: return 'headquarters';
        case NodeType.Station: return 'station';
        case NodeType.Base: return 'base';
        case NodeType.Colony: return 'colony';
        default: return 'satellite';
    }
}

export const NetworkGraph: React.FC<NetworkGraphProps> = ({ nodes, links }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const simulationRef = useRef<d3.Simulation<D3Node, D3Link>>();

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = parseInt(svg.style('width'));
    const height = parseInt(svg.style('height'));

    const d3Nodes: D3Node[] = nodes.map(n => ({ ...n }));
    const d3Links: D3Link[] = links.map(l => ({ ...l, source: l.source, target: l.target }));

    if (!simulationRef.current) {
        simulationRef.current = d3.forceSimulation<D3Node, D3Link>(d3Nodes)
            .force('link', d3.forceLink<D3Node, D3Link>().id(d => d.id).distance(200))
            .force('charge', d3.forceManyBody().strength(-800))
            .force('center', d3.forceCenter(width / 2, height / 2));
    }
    
    const simulation = simulationRef.current;
    
    svg.selectAll('*').remove();

    const link = svg.append('g')
      .selectAll('line')
      .data(d3Links)
      .join('line')
      .attr('stroke-width', 2.5)
      .attr('class', 'transition-stroke duration-500')
      .style('stroke', d => statusColors[d.status]);

    const nodeGroup = svg.append('g')
        .selectAll('g')
        .data(d3Nodes, d => d.id)
        .join('g');

    nodeGroup.append('circle')
      .attr('r', 30)
      .attr('class', 'transition-colors duration-500')
      .style('fill', d => statusColors[d.status])
      .style('stroke', '#9ca3af')
      .style('stroke-width', 2);

    nodeGroup.append('text')
        .attr('x', 0)
        .attr('y', 45)
        .attr('text-anchor', 'middle')
        .attr('fill', 'white')
        .attr('font-size', '12px')
        .attr('font-weight', 'bold')
        .text(d => d.name);

    // D3 doesn't handle SVGs from React components well. Using raw SVG strings.
    const iconSVG = (name: string) => {
        const icons: {[key: string]: string} = {
            'headquarters': '<path d="M12.75 3.03v.51L16 6v6h-3v4.5l-1.5 1.5-1.5-1.5V12H7V6l3.25-2.46v-.51h-1.5V1.5h4.5v1.53h-1.5zM9 12h6v2.59l-3 3-3-3V12zm3-9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5z"/>',
            'station': '<path fill-rule="evenodd" d="M8.506 3.012A.75.75 0 0 0 7.5 3.75v1.512c-2.22-.38-4.24-.136-5.83.626a.75.75 0 0 0 .86 1.343c1.23-.585 2.87-.71 4.47-.454v1.475L1 8.525l.5-4.5 4.506-.5L1 4.525v-1.5l3-1 .5 4.506L8.506 3.012ZM15 4.525 10.494 4.025l.5-4.5 3 1v1.5L19 3.025l-4.5.5L19 4.025l-.5 4.5-5.994.494v-1.475c1.6-.256 3.24-.13 4.47.454a.75.75 0 0 0 .86-1.342c-1.59-.763-3.61-.907-5.83-.627V3.75a.75.75 0 0 0-1.006-.738L12.5 7.019l4.006.494.5-4.5-3-1v-1.5l3.5.5-.5 4.5ZM8.506 17.488l-4.006-.494-.5 4.5 3 1v-1.5l3.5-.5.5-4.5L1 19.475l4.5-.5L1 18.975l.5-4.5 5.994-.494v1.475c-1.6.256-3.24.13-4.47-.454a.75.75 0 0 0-.86 1.342c1.59.763 3.61.907 5.83.627v-1.512a.75.75 0 0 0-1.006.738ZM15 19.475l4.5.5-4.506.5L15 24l-3-1v-1.5l-3.5-.5.5-4.506L15.5 17.012a.75.75 0 0 0 1.006.738v1.512c2.22-.38 4.24-.136 5.83.626a.75.75 0 1 0 .86-1.343c-1.23-.585-2.87-.71-4.47-.454v-1.475L19 15.475l.5 4.5-4.5-.5Z"/>',
            'base': '<path fill-rule="evenodd" d="M12 1.5a.75.75 0 0 1 .75.75v3.116c2.441.44 4.482 2.481 4.922 4.922h3.116a.75.75 0 0 1 0 1.5h-3.116c-.44 2.441-2.481 4.482-4.922 4.922v3.116a.75.75 0 0 1-1.5 0v-3.116c-2.441-.44-4.482-2.481-4.922-4.922H3.75a.75.75 0 0 1 0-1.5h3.116c.44-2.441 2.481-4.482 4.922-4.922V2.25A.75.75 0 0 1 12 1.5ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/>',
            'colony': '<path d="M12 2.25c-5.376 0-9.75 4.374-9.75 9.75s4.374 9.75 9.75 9.75 9.75-4.374 9.75-9.75S17.376 2.25 12 2.25Zm0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5ZM12 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm-4 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"/>',
        };
        return icons[name] || '';
    };

    nodeGroup.append('g')
        .html(d => `<svg viewBox="0 0 24 24" width="30" height="30" x="-15" y="-15" fill="white">${iconSVG(nodeTypeIcon(d.type))}</svg>`);

    const drag = d3.drag<SVGGElement, D3Node>()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      });

    nodeGroup.call(drag);

    simulation.nodes(d3Nodes).on('tick', () => {
        link
          .attr('x1', d => (d.source as D3Node).x!)
          .attr('y1', d => (d.source as D3Node).y!)
          .attr('x2', d => (d.target as D3Node).x!)
          .attr('y2', d => (d.target as D3Node).y!);
        
        nodeGroup.attr('transform', d => `translate(${d.x},${d.y})`);
    });

    simulation.force<d3.ForceLink<D3Node, D3Link>>('link')!.links(d3Links);
    simulation.alpha(1).restart();
    
  }, [nodes, links]);

  return <svg ref={svgRef} width="100%" height="100%"></svg>;
};
