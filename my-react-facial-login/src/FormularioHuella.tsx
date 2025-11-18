import { useState } from 'react';

export function FormularioHuella() {
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [verificacion, setVerificacion] = useState('');
  const [usuarios, setUsuarios] = useState([]);

  const API = 'http://127.0.0.1:8000';

  const capturarHuella = async () => {
    try {
      const res = await fetch(`${API}/huella/capturar`);
      const data = await res.json();
      setMensaje(data.mensaje || '✅ Huella capturada');
    } catch (error) {
      setMensaje('❌ Error al capturar la huella');
    }
  };

  const guardarHuella = async () => {
    if (!nombre.trim()) {
      alert('Ingresa el nombre');
      return;
    }

    try {
      const res = await fetch(`${API}/huella/guardar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre }),
      });
      const data = await res.json();
      if (res.ok) {
        setMensaje(`✅ ${data.mensaje}`);
      } else {
        setMensaje(`❌ ${data.detail}`);
      }
    } catch (error) {
      setMensaje('❌ Error al guardar la huella');
    }
  };

  const verificarHuella = async () => {
    if (!nombre.trim()) {
      alert('Ingresa el nombre');
      return;
    }

    try {
      const res = await fetch(`${API}/huella/verificar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre }),
      });
      const data = await res.json();
      if (res.ok) {
        setVerificacion(data.resultado);
        setMensaje(data.similitud ? `🔍 Similitud: ${data.similitud}` : '');
      } else {
        setVerificacion(`❌ ${data.detail}`);
      }
    } catch (error) {
      setVerificacion('❌ Error al verificar la huella');
    }
  };

  const listarUsuarios = async () => {
    try {
      const res = await fetch(`${API}/usuarios`);
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      setMensaje('❌ Error al listar usuarios');
    }
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">Sistema de Huella Biométrica</h2>

      <input
        className="border p-2 w-full"
        placeholder="Nombre del usuario"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <div className="space-x-2">
        <button className="bg-yellow-500 px-4 py-2 text-white" onClick={capturarHuella}>
          📸 Capturar
        </button>
        <button className="bg-green-600 px-4 py-2 text-white" onClick={guardarHuella}>
          💾 Guardar
        </button>
        <button className="bg-blue-600 px-4 py-2 text-white" onClick={verificarHuella}>
          🔍 Verificar
        </button>
        <button className="bg-gray-600 px-4 py-2 text-white" onClick={listarUsuarios}>
          📋 Ver Usuarios
        </button>
      </div>

      {mensaje && <p className="text-sm text-gray-800">ℹ️ {mensaje}</p>}
      {verificacion && <p className="text-lg font-bold">{verificacion}</p>}

      {usuarios.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-bold">Usuarios Registrados</h3>
          <ul className="list-disc ml-6">
            {usuarios.map((u: any, i: number) => (
              <li key={i}>
                {u.nombre} – {new Date(u.fecha).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
