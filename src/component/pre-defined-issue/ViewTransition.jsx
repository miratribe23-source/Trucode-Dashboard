import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getAllStepsForIssue } from '../../api_services/issueService';
import mermaid from 'mermaid';
import NoDataFound from '../UiComponents/NoDataFound';
import { Controls } from 'reactflow';
import Loader from '../UiComponents/Loader';

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
});

const ViewTransition = () => {
  const location = useLocation();
  const flowchartId = location.pathname.split('/')[3];
  const [steps, setAllSteps] = useState([]);
  const chartRef = useRef(null);
  const [loading,setLoading]=useState(false);

 

  // Sanitize string to valid Mermaid ID (letters, numbers, underscore)
  const sanitizeId = (str) =>
    str
      .toString()
     .replace(/"/g, 'z')
    .replace(/"/g, '&quot;')
      .replace(/\\/g, '\\\\')   // escape backslash
    .replace(/\\/g, '\\\\')   // escape backslash
    .replace(/"/g, '\\"')     // escape double quotes
    .replace(/\n/g, ' ')      // replace newlines with space
    .replace(/\|/g, '\\|')    // escape pipe
    .replace(/>/g, '\\>')     // escape greater-than
    .replace(/\(/g, '-')
     .replace(/\)/g, '-');


    
    


  // Escape labels for Mermaid (escape quotes, backslashes, < >, newlines etc)
const escapeLabel = (str) =>
  str
      .toString()
     .replace(/"/g, '*')
      .replace(/\\/g, '\\\\')   // escape backslash
     .replace(/\\/g, '\\\\')   // escape backslash
    .replace(/"/g, '\\"')     // escape double quotes
    .replace(/\n/g, ' ')      // replace newlines with space
    .replace(/\|/g, '\\|')    // escape pipe
    .replace(/>/g, '\\>')     // escape greater-than
    .replace(/\{/g, '\\{')    // escape curly brace
    .replace(/\}/g, '\\}')   // escape curly brace
    .replace(/\(/g, '-')
     .replace(/\)/g, '-');

    







const buildMermaidDiagram = () => {
  let diagram = 'graph TD\n';
  const nodes = new Map(); // Map of nodeId -> shape
  const labelMap = new Map(); // Map of name -> nodeId
  let counter = 0;

  // Step 1: Create unique node IDs and shapes
  const addNode = (name, type, cat) => {
    if (labelMap.has(name)) return labelMap.get(name);

    const nodeId = `node_${counter++}`;
    const label = escapeLabel(name);

    let shape = `["${label}"]`; // Default shape
    if (type === 'Question') shape = `{${label}}`;
    else if (cat === 'flow') shape = `[[${label}]]`;

    nodes.set(nodeId, shape);
    labelMap.set(name, nodeId);

    return nodeId;
  };

  // Step 2: Collect all nodes
  steps.forEach(({ current_step_name, next_step_name, category, step_type }) => {
    addNode(current_step_name, step_type, category);
    addNode(next_step_name, step_type, category);
  });

  // Step 3: Render all node definitions
  for (const [nodeId, shape] of nodes.entries()) {
    diagram += `  ${nodeId}${shape}\n`;
  }

  // Step 4: Add edges
  steps.forEach(({ current_step_name, next_step_name, condition }) => {
    const from = labelMap.get(current_step_name);
    const to = labelMap.get(next_step_name);
    const conditionLabel =
      condition && condition !== 'ALWAYS' ? `|${escapeLabel(condition)}|` : '';
    diagram += `  ${from} -->${conditionLabel} ${to}\n`;
  });

  console.log("Mermaid Diagram:\n", diagram);
  return diagram;
};

 const fetchSteps = async () => {
  setLoading(prev=>!prev)
      try {
        const response = await getAllStepsForIssue(flowchartId);
        setAllSteps(response.data);
        setLoading(prev=>!prev)
      } catch (e) {
        console.error("Fetch error:", e);
      }
    };

 useEffect(() => {
   
    fetchSteps();
  }, [flowchartId]);


  useEffect(() => {
    if (!chartRef.current || steps.length === 0) return;

    const diagram = buildMermaidDiagram();

    chartRef.current.innerHTML = `<div class="mermaid">${diagram}</div>`;

    mermaid.init(undefined, chartRef.current.querySelectorAll('.mermaid'));
  }, [steps]);


  
  

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="mb-4 text-xl font-semibold">Flowchart for ID: {flowchartId}</h2>

      <div className="overflow-auto border border-gray-300 rounded p-4 min-h-[300px] ">
        {loading ? (<Loader/>):
        
        steps.length <= 0 ? (
          <NoDataFound />
        ) : (
          <div ref={chartRef} />
        )}
      </div>
    </div>
  );
};

export default ViewTransition;
