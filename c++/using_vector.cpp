#include<iostream>
#include<vector>
using namespace std;
int main()
{
    vector<int>v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(3);
    cout<<"vector before pop ";
    for(int i:v)
    {
cout<<i<<" ";
    }
    v.pop_back();
    cout<<"vector after pop ";
      for(int i:v)
    {
cout<<i<<" ";
    }
}