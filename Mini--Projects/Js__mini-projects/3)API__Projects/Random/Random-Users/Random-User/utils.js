export function getDomElement(selection,multiple = false) {
    
  const element = document[`querySelector${multiple? 'All' : ''}`](selection);

  if (element) {
      return element;
  }

  throw new Error('no element selected');
}