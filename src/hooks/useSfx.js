import useSound from "use-sound";

export default function useSfx() {
  const [playClick] = useSound("/sfx/click.wav",  { volume: 0.35 });
  const [playWhoosh] = useSound("/sfx/woosh.wav", { volume: 0.5  });
  const [playChime] = useSound("/sfx/chime.wav",   { volume: 0.5  });

  return { playClick, playWhoosh, playChime };
}
