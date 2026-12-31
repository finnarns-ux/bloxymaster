B,M,E,K='TX3LPaxmHKxFdv7VOQHJ','JBFqnCBsd6RMkjVDRZzb','pqHfZKP75CvOlQylNhV4','bIHbv24MWmeRgasZH58o'
Z=[('e1',E,"[ruhig] Drei Uhr nachts. Es schneit. Und draußen klingelt der Eiswagen."),('b1',B,"[müde] Im Winter. Genial."),('m1',M,"[freundlich, leise] Guten Abend, Bruno. Eine Kugel?"),
('b2',B,"[gelangweilt] Was kostet die?"),('m2',M,"[sanft] Nur deine Seele."),('b3',B,"[trocken] Letztes Jahr waren es noch eins zwanzig."),('m3',M,"[höflich] Ja. Alles wird teurer."),
('e2',E,"[ruhig] Seine Sorten haben Namen. Und sie blinzeln."),('b4',B,"[müde] Haben Sie Vanille?"),('m4',M,"[freundlich] Ich habe Kevin."),('b5',B,"[trocken] Den kenne ich. Nein, danke."),
('b6',B,"[misstrauisch] Moment. Ist das unser Strom?"),('m5',M,"[verlegen] Nur ganz kurz."),('b7',B,"[empört] Seit drei Stunden? Wissen Sie, was das KOSTET?"),
('e3',E,"[trocken] Bruno zieht den Stecker."),('m6',M,"[höflich] Das ist jetzt aber unhöflich."),('k1',K,"[traurig] Ich war Pistazie."),
('e4',E,"[ruhig] Am Morgen steht ein Schneemann im Garten. Den hat keiner gebaut."),('m7',M,"[freundlich, leise] Guten Morgen, Bruno."),('b8',B,"[müde] Ich hole den Föhn."),
('e5',E,"[neugierig] Föhnen oder stehen lassen? Schreib es rein.")]
if __name__=='__main__':
    import re;print(sum(len(z[2]) for z in Z),'Zeichen,',sum(len(re.sub(r'\[.*?\] ','',z[2]).split()) for z in Z),'Wörter')
