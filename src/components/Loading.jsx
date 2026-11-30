import { Leaf } from 'lucide-react';

export default function Loading() {
  return (
    <div className="loading-screen">
      <div className="loading-orbit">
        <span />
        <span />
        <Leaf />
      </div>
      <h1>HERBÉLLE</h1>
      <p>The Rooted Kitchen</p>
      <div className="loading-track">
        <i />
      </div>
      <small>Preparing your kitchen</small>
    </div>
  );
}
