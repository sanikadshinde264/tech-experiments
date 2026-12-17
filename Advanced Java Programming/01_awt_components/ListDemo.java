import java.awt.*;

public class ListDemo extends Frame {
    public static void main(String[] args) {
        ListDemo l11=new ListDemo();
        List l=new List();

        Label la1=new Label("subject");
        la1.setBounds(50,150,50,50 );
        l11.add(la1);

        l.add("first");
        l.add("second..");
        l.add("third..");
        l.add("fourth..");
        l.setBounds(250,50,80,40  );
        l11.setVisible(true);
        l11.setSize(500,500);
        l11.setLayout(null);
        l11.add(l);
    }
}
