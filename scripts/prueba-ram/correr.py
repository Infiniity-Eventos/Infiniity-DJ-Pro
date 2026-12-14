import sys, os, time, gi
gi.require_version('WebKit2','4.1'); gi.require_version('Gtk','3.0')
from gi.repository import WebKit2, Gtk, GLib
modo, html = sys.argv[1], sys.argv[2]
def rss():
    tot=0
    for p in os.listdir('/proc'):
        if not p.isdigit(): continue
        try:
            st=open(f'/proc/{p}/status').read()
            if 'WebKitWebProces' in st.split('\n')[0] and f'PPid:\t{os.getpid()}' in st:
                tot+=int([l for l in st.split('\n') if l.startswith('VmRSS')][0].split()[1])
        except Exception: pass
    return tot//1024
w=Gtk.Window(); v=WebKit2.WebView(); s=v.get_settings()
s.set_media_playback_requires_user_gesture(False); w.add(v); w.show_all()
marcas={}
def titulo(*a):
    t=v.get_title() or ''
    print('titulo',t,flush=True)
    if t=='preparada': v.run_javascript('empezar()',None,None,None)
    if t.split(' ')[0] in ('inicio','fin','listo') or t.startswith('error'):
        marcas[t]=rss(); print(modo,t,marcas[t],'MB',flush=True)
        if t.startswith('listo') or t.startswith('error'): Gtk.main_quit()
v.connect('notify::title',titulo)
v.load_uri('file://'+html+'?modo='+modo)
GLib.timeout_add_seconds(int(sys.argv[3]) if len(sys.argv)>3 else 600,Gtk.main_quit)
Gtk.main()
