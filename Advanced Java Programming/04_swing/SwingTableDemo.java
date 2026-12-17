import javax.swing.*;
import java.awt.*;

public class SwingTableDemo {
    public static void main(String[] args) {
        JFrame j1 = new JFrame("Demo");
        j1.setVisible(true);
        j1.setSize(500,500);
        j1.setLayout(new FlowLayout());

        String data[][]={{"anish","1000"},
            {"sanjay","2000"},
            {"hoy","3000"}
        };
        String col[]={"NAME","SALARY"};
        JTable t1=new JTable(data,col);
        j1.add(t1);
    }
}
